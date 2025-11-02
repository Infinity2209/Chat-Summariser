import React from 'react';
import { MessageSquare, Plus, Clock } from 'lucide-react';

function ConversationsSidebar({ conversations, currentConversation, onSelectConversation, onNewConversation }) {
    return (
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-green-600" />
                Conversations
            </h2>
            <button
                onClick={onNewConversation}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-4 rounded-xl font-medium hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg mb-4 flex items-center justify-center gap-2"
            >
                <Plus className="w-5 h-5" />
                New Conversation
            </button>
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {conversations.map(conv => (
                    <div
                        key={conv.id}
                        onClick={() => onSelectConversation(conv)}
                        className={`p-3 rounded-xl cursor-pointer transition-all ${currentConversation?.id === conv.id
                            ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                            : 'bg-white/50 hover:bg-white/80 border border-gray-200'
                            }`}
                    >
                        <p className="font-medium truncate">{conv.title}</p>
                        <p className={`text-sm flex items-center gap-1 mt-1 ${currentConversation?.id === conv.id ? 'text-white/80' : 'text-gray-500'
                            }`}>
                            <Clock className="w-3 h-3" />
                            {new Date(conv.start_time).toLocaleString()}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ConversationsSidebar;
