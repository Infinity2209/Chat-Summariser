import React from 'react';
import { Search, MessageSquare, Loader2 } from 'lucide-react';

function QuerySection({ query, setQuery, onQuery, queryResult, loading }) {
    const handleQuery = () => {
        if (query.trim()) {
            onQuery();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleQuery();
        }
    };

    return (
        <div className="mt-6 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Search className="w-5 h-5 text-green-600" />
                Query Past Conversations
            </h2>
            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none bg-white/50"
                    placeholder="Ask about past conversations..."
                />
                <button
                    onClick={handleQuery}
                    disabled={loading}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2"
                >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                    Query
                </button>
            </div>
            {queryResult && (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-green-600" />
                        Response:
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{queryResult}</p>
                </div>
            )}
        </div>
    );
}

export default QuerySection;
