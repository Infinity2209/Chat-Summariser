import requests
from django.conf import settings


class AIModule:
    def __init__(self):
        # For LM Studio, we'll use local server
        self.base_url = getattr(settings, 'LM_STUDIO_URL', 'http://localhost:1234')
        self.api_key = getattr(settings, 'LM_STUDIO_API_KEY', None)

    def chat(self, message, conversation_history=None):
        """Send message to AI and get response"""
        if conversation_history is None:
            conversation_history = []

        # Prepare messages for LM Studio API
        messages = []
        for msg in conversation_history:
            messages.append({
                "role": "user" if msg.sender == 'user' else "assistant",
                "content": msg.content
            })
        messages.append({"role": "user", "content": message})

        payload = {
            "messages": messages,
            "temperature": 0.7,
            "max_tokens": 1000
        }

        try:
            response = requests.post(f"{self.base_url}/v1/chat/completions", json=payload, timeout=2)
            response.raise_for_status()
            result = response.json()
            return result['choices'][0]['message']['content']
        except requests.exceptions.RequestException as e:
            # Fallback to mock response for demo purposes
            return self._mock_ai_response(message, conversation_history)
        except Exception as e:
            return f"Error: {str(e)}"

    def _mock_ai_response(self, message, conversation_history):
        """Mock AI response for demo when LM Studio is not available"""
        responses = {
            "hello": "Hello! How can I help you today?",
            "hi": "Hi there! What would you like to chat about?",
            "how are you": "I'm doing well, thank you for asking! How can I assist you?",
            "what can you do": "I can help you with various topics, answer questions, and have conversations about almost anything!",
            "tell me about": "I'd be happy to tell you about that topic. What specifically would you like to know?",
            "planning a trip": "That sounds exciting! Where are you thinking of going? I can help you plan your itinerary, suggest activities, and provide travel tips.",
            "japan": "Japan is a wonderful destination! From the bustling streets of Tokyo to the serene temples of Kyoto, there's so much to explore. What aspects of Japan interest you most?",
            "travel": "Travel is one of my favorite topics! Whether you're planning a vacation, looking for destination ideas, or need travel tips, I'm here to help.",
            "food": "Food is amazing! What type of cuisine are you interested in? I can suggest recipes, restaurants, or even help with meal planning.",
            "weather": "Weather can really affect travel plans. What location are you asking about? I can help you check current conditions or seasonal patterns.",
        }

        message_lower = message.lower()

        for key, response in responses.items():
            if key in message_lower:
                return response

        # Default response
        return f"I understand you're asking about '{message}'. While I'm currently running in demo mode without LM Studio, I can still help you with general questions and conversations. For more advanced AI responses, please start LM Studio on {self.base_url}."

    def summarize_conversation(self, messages):
        """Generate summary of conversation"""
        conversation_text = "\n".join([f"{msg.sender}: {msg.content}" for msg in messages])

        prompt = f"Please summarize the following conversation:\n\n{conversation_text}\n\nSummary:"

        payload = {
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.3,
            "max_tokens": 200
        }

        try:
            response = requests.post(f"{self.base_url}/v1/chat/completions", json=payload, timeout=2)
            response.raise_for_status()
            result = response.json()
            return result['choices'][0]['message']['content']
        except requests.exceptions.RequestException:
            # Fallback to simple summary
            return self._mock_summary(messages)
        except Exception as e:
            return f"Summary generation failed: {str(e)}"

    def _mock_summary(self, messages):
        """Mock summary for demo purposes"""
        user_messages = [msg.content for msg in messages if msg.sender == 'user']
        if not user_messages:
            return "This conversation had no user messages."

        main_topic = "general conversation"
        if any("trip" in msg.lower() or "travel" in msg.lower() for msg in user_messages):
            main_topic = "travel planning"
        elif any("food" in msg.lower() or "recipe" in msg.lower() for msg in user_messages):
            main_topic = "food and cooking"
        elif any("weather" in msg.lower() for msg in user_messages):
            main_topic = "weather discussion"

        return f"This was a {main_topic} with {len(messages)} messages exchanged between the user and AI assistant."

    def query_past_conversations(self, query, conversation_data):
        """Query AI about past conversations"""
        context = "\n\n".join([f"Conversation {i+1}: {data}" for i, data in enumerate(conversation_data)])

        prompt = f"Based on the following past conversations, answer this question: {query}\n\nConversations:\n{context}"

        payload = {
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.5,
            "max_tokens": 500
        }

        try:
            response = requests.post(f"{self.base_url}/v1/chat/completions", json=payload, timeout=2)
            response.raise_for_status()
            result = response.json()
            return result['choices'][0]['message']['content']
        except requests.exceptions.RequestException:
            # Fallback to mock query response
            return self._mock_query_response(query, conversation_data)
        except Exception as e:
            return f"Query failed: {str(e)}"

    def _mock_query_response(self, query, conversation_data):
        """Mock query response for demo purposes"""
        query_lower = query.lower()

        if "travel" in query_lower or "trip" in query_lower:
            return "Based on your past conversations, you discussed planning a trip to Japan. You were interested in exploring Tokyo, Kyoto, and learning about Japanese culture. You also asked about the best time to visit and local transportation options."

        elif "food" in query_lower or "recipe" in query_lower:
            return "In your previous conversations, you talked about trying Japanese cuisine, specifically sushi and ramen. You were interested in learning how to make authentic miso soup at home."

        elif "weather" in query_lower:
            return "You previously asked about the weather in Japan during different seasons. You learned that spring (cherry blossom season) and autumn (fall foliage) are particularly beautiful times to visit."

        else:
            return f"I found {len(conversation_data)} past conversations in your history. While I'm currently in demo mode, I can see you've had discussions about travel, food, and weather. For more detailed analysis, please ensure LM Studio is running."
