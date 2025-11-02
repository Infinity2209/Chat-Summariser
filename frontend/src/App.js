import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import Header from './components/Header';
import ConversationsSidebar from './components/ConversationsSidebar';
import ChatInterface from './components/ChatInterface';
import QuerySection from './components/QuerySection';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [accessToken, setAccessToken] = useState('');
  const [refreshToken, setRefreshToken] = useState('');
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [query, setQuery] = useState('');
  const [queryResult, setQueryResult] = useState('');
  const [loading, setLoading] = useState(false);

  const refreshAccessToken = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/token/refresh/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh: refreshToken })
      });
      if (response.ok) {
        const data = await response.json();
        setAccessToken(data.access);
        return data.access;
      } else {
        handleLogout();
      }
    } catch (error) {
      console.error('Error refreshing token:', error);
      handleLogout();
    }
    return null;
  };

  const handleLogin = (access, refresh) => {
    setAccessToken(access);
    setRefreshToken(refresh);
    setIsLoggedIn(true);
    fetchConversations(access);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAccessToken('');
    setRefreshToken('');
    setConversations([]);
    setCurrentConversation(null);
    setMessages([]);
  };

  const fetchConversations = async (token) => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/conversations/', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setConversations(data);
      } else if (response.status === 401) {
        await refreshAccessToken();
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
    }
  };

  const startNewConversation = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/conversations/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({ title: `Conversation ${conversations.length + 1}` })
      });
      if (response.ok) {
        const data = await response.json();
        setCurrentConversation(data);
        setMessages([]);
        fetchConversations(accessToken);
      } else if (response.status === 401) {
        const newToken = await refreshAccessToken();
        if (newToken) startNewConversation();
      }
    } catch (error) {
      console.error('Error starting conversation:', error);
    }
  };

  const selectConversation = async (conversation) => {
    setCurrentConversation(conversation);
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/conversations/${conversation.id}/`, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
      } else if (response.status === 401) {
        const newToken = await refreshAccessToken();
        if (newToken) selectConversation(conversation);
      }
    } catch (error) {
      console.error('Error fetching conversation:', error);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !currentConversation) return;

    setLoading(true);
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/conversations/${currentConversation.id}/send_message/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({ message: inputMessage })
      });
      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [...prev, data.user_message, data.ai_message]);
        setInputMessage('');
      } else if (response.status === 401) {
        const newToken = await refreshAccessToken();
        if (newToken) sendMessage();
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
    setLoading(false);
  };

  const endConversation = async () => {
    if (!currentConversation) return;

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/conversations/${currentConversation.id}/end_conversation/`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      if (response.ok) {
        setCurrentConversation(null);
        fetchConversations(accessToken);
      } else if (response.status === 401) {
        const newToken = await refreshAccessToken();
        if (newToken) endConversation();
      }
    } catch (error) {
      console.error('Error ending conversation:', error);
    }
  };

  const queryPastConversations = async () => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/api/query/query_past/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({ query })
      });
      if (response.ok) {
        const data = await response.json();
        setQueryResult(data.response);
      } else if (response.status === 401) {
        const newToken = await refreshAccessToken();
        if (newToken) queryPastConversations();
      }
    } catch (error) {
      console.error('Error querying:', error);
    }
    setLoading(false);
  };

  if (!isLoggedIn) {
    return showSignup ? (
      <Signup onSignup={handleLogin} />
    ) : (
      <Login onLogin={handleLogin} onShowSignup={() => setShowSignup(true)} />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <Header onLogout={handleLogout} />

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ConversationsSidebar
            conversations={conversations}
            currentConversation={currentConversation}
            onSelectConversation={selectConversation}
            onNewConversation={startNewConversation}
          />

          <ChatInterface
            currentConversation={currentConversation}
            messages={messages}
            inputMessage={inputMessage}
            setInputMessage={setInputMessage}
            onSendMessage={sendMessage}
            onEndConversation={endConversation}
            loading={loading}
          />
        </div>

        <QuerySection
          query={query}
          setQuery={setQuery}
          onQuery={queryPastConversations}
          queryResult={queryResult}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;