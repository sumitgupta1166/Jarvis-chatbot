import { useEffect, useRef } from 'react';
import './index.css';
import { useChat } from './hooks/useChat';
import HudFrame from './components/HudFrame';
import WelcomeScreen from './components/WelcomeScreen';
import MessageBubble from './components/MessageBubble';
import ThinkingIndicator from './components/ThinkingIndicator';
import ChatInput from './components/ChatInput';
import ErrorBanner from './components/ErrorBanner';
import styles from './App.module.css';

export default function App() {
  const { messages, isLoading, error, sendMessage, clearChat } = useChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const hasMessages = messages.length > 0;

  return (
    <div className={styles.app}>
      <HudFrame />
      <main className={styles.main}>
        {!hasMessages ? (
          <WelcomeScreen onQuestion={sendMessage} />
        ) : (
          <div className={styles.messageList}>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <ThinkingIndicator />}
            {error && (
              <ErrorBanner
                message={error}
                onDismiss={clearChat}
              />
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </main>
      <ChatInput
        onSend={sendMessage}
        isLoading={isLoading}
        onClear={clearChat}
        hasMessages={hasMessages}
      />
    </div>
  );
}
