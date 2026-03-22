import { useState, useRef } from 'react';
import styles from './ChatInput.module.css';

export default function ChatInput({ onSend, isLoading, onClear, hasMessages }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = () => {
    if (!value.trim() || isLoading) return;
    onSend(value);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = (e) => {
    setValue(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        {/* Left HUD element */}
        <div className={styles.hudLeft}>
          <div className={styles.triangle} />
          <span className={styles.hudLabel}>INPUT</span>
        </div>

        <div className={styles.inputArea}>
          <textarea
            ref={textareaRef}
            className={styles.textarea}
            value={value}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Query the Marvel intelligence database…"
            rows={1}
            disabled={isLoading}
          />
        </div>

        <div className={styles.actions}>
          {hasMessages && (
            <button className={styles.clearBtn} onClick={onClear} title="Clear conversation">
              <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          <button
            className={`${styles.sendBtn} ${isLoading ? styles.loading : ''}`}
            onClick={handleSubmit}
            disabled={isLoading || !value.trim()}
            aria-label="Send"
          >
            {isLoading ? (
              <div className={styles.spinner} />
            ) : (
              <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
                <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      <div className={styles.hint}>
        <span>ENTER to send</span>
        <span className={styles.divider}>·</span>
        <span>SHIFT+ENTER for new line</span>
        <span className={styles.divider}>·</span>
        <span>Powered by Claude AI</span>
      </div>
    </div>
  );
}
