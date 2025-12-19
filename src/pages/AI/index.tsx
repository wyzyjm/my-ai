import React, { useEffect, useState } from 'react';
import { useStreamingChat } from '@/hooks/useStreamingChat';

const appKey = import.meta.env.VITE_APP_KEY;



export default function AiChatBox() {
  const { streamData, isStreaming, startStream, stopStream, error } = useStreamingChat();
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;

    startStream("/dify/broker/agent/stream", {
      insId: "1",
      bizType: "app:agent",
      bizId: appKey,
      agentId: appKey,
      path: "/chat-messages",
      difyJson: {
        inputs: {
          appKey,
          // ...inputs
        },
        response_mode: "streaming",
        user: "document-drafting-user", // 
        conversation_id: "",
        query: inputValue || "1",
      },
    });
    setInputValue('');
  };
  useEffect(() => {
    if (error) {
      stopStream();
    }
  }, [error, stopStream]);

  return (
    <div className=''>
      <h2 >AI 对话</h2>

      <div style={{ minHeight: '150px', backgroundColor: '#f9f9f9', padding: '0.5rem', marginBottom: '1rem' }}>
        {streamData.map((chunk) => (
          <span key={chunk.id}>{chunk.text}</span>
        ))}
        {isStreaming && <span>▍</span>}
      </div>

      {error && <div style={{ color: 'red' }}>Error: {error.message}</div>}

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyUp={(e) => e.key === 'Enter' && handleSend()}
          disabled={isStreaming}
          style={{ flex: 1, padding: '0.5rem' }}
        />
        {!isStreaming ? (
          <button onClick={handleSend}>发送</button>
        ) : (
          <button onClick={stopStream}>停止</button>
        )}
      </div>
    </div>
  );
}
