from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Conversation, Message
from .serializers import ConversationSerializer, ConversationListSerializer, MessageSerializer
from .ai_module import AIModule
from django.utils import timezone

class ConversationViewSet(viewsets.ModelViewSet):
    queryset = Conversation.objects.all()
    serializer_class = ConversationSerializer

    def get_queryset(self):
        return Conversation.objects.filter(user=self.request.user)

    def get_serializer_class(self):
        if self.action == 'list':
            return ConversationListSerializer
        return ConversationSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'])
    def send_message(self, request, pk=None):
        conversation = self.get_object()
        message_text = request.data.get('message')

        if not message_text:
            return Response({'error': 'Message is required'}, status=status.HTTP_400_BAD_REQUEST)

        # Save user message
        user_message = Message.objects.create(
            conversation=conversation,
            sender='user',
            content=message_text
        )

        # Get AI response
        ai_module = AIModule()
        conversation_history = list(conversation.messages.all())
        ai_response = ai_module.chat(message_text, conversation_history)

        # Save AI message
        ai_message = Message.objects.create(
            conversation=conversation,
            sender='ai',
            content=ai_response
        )

        return Response({
            'user_message': MessageSerializer(user_message).data,
            'ai_message': MessageSerializer(ai_message).data
        })

    @action(detail=True, methods=['post'])
    def end_conversation(self, request, pk=None):
        conversation = self.get_object()
        conversation.status = 'ended'
        conversation.end_time = timezone.now()

        # Generate summary
        ai_module = AIModule()
        messages = list(conversation.messages.all())
        summary = ai_module.summarize_conversation(messages)
        conversation.summary = summary

        conversation.save()

        return Response({'status': 'Conversation ended', 'summary': summary})

class QueryViewSet(viewsets.ViewSet):
    @action(detail=False, methods=['post'])
    def query_past(self, request):
        query = request.data.get('query')
        if not query:
            return Response({'error': 'Query is required'}, status=status.HTTP_400_BAD_REQUEST)

        # Get all ended conversations for the user
        conversations = Conversation.objects.filter(user=request.user, status='ended')
        conversation_data = []

        for conv in conversations:
            messages_text = "\n".join([f"{msg.sender}: {msg.content}" for msg in conv.messages.all()])
            conversation_data.append(f"Title: {conv.title}\nSummary: {conv.summary}\nMessages:\n{messages_text}")

        # Query AI
        ai_module = AIModule()
        response = ai_module.query_past_conversations(query, conversation_data)

        return Response({'query': query, 'response': response})


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email', '')

    if not username or not password:
        return Response({'error': 'Username and password are required'}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        user = User.objects.create_user(username=username, password=password, email=email)
        refresh = RefreshToken.for_user(user)
        return Response({
            'message': 'User created successfully',
            'access': str(refresh.access_token),
            'refresh': str(refresh)
        }, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
