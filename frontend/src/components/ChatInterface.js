import React from 'react';
import { MessageSquare, Send, Loader2, X } from 'lucide-react';

function ChatInterface({ currentConversation, messages, inputMessage, setInputMessage, onSendMessage, onEndConversation, loading }) {
    const handleSendMessage = () => {
        if (inputMessage.trim()) {
            onSendMessage();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    if (!currentConversation) {
        return (
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 lg:col-span-2 flex flex-col">
                <div className="flex-1 flex items-center justify-center text-gray-500 p-6">
                    <div className="text-center">
                        <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-lg font-medium">No conversation selected</p>
                        <p className="text-sm mt-2">Start a new conversation or select an existing one</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 lg:col-span-2 flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">{currentConversation.title}</h2>
                <button
                    onClick={onEndConversation}
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all font-medium"
                >
                    <X className="w-4 h-4" />
                    End
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 h-[400px]">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[70%] p-4 rounded-2xl shadow-sm ${msg.sender === 'user'
                                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                                : 'bg-white border border-gray-200 text-gray-800'
                                }`}
                        >
                            {msg.content}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white border border-gray-200 p-4 rounded-2xl shadow-sm flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin text-green-600" />
                            <span className="text-gray-600">AI is typing...</span>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-6 border-t border-gray-200">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none bg-white/50"
                        placeholder="Type your message..."
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={loading}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ChatInterface;
