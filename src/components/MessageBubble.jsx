import styles from './MessageBubble.module.css';

function formatText(text) {
  // Bold: **text**
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Italic: *text*
  text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
  // Code inline: `code`
  text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Line breaks
  text = text.replace(/\n\n/g, '</p><p>');
  text = text.replace(/\n/g, '<br>');
  return `<p>${text}</p>`;
}

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`${styles.row} ${isUser ? styles.rowUser : styles.rowBot}`}>
      {/* Avatar */}
      <div className={`${styles.avatar} ${isUser ? styles.avatarUser : styles.avatarBot}`}>
        {isUser ? (
          <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
          </svg>
        ) : (
          <span className={styles.jarvisLetter}>J</span>
        )}
      </div>

      {/* Bubble */}
      <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleBot}`}>
        {!isUser && (
          <div className={styles.sender}>
            <span className={styles.senderName}>J.A.R.V.I.S.</span>
            <span className={styles.senderDot} />
          </div>
        )}
        <div
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: formatText(message.content) }}
        />
        {isUser && (
          <div className={styles.senderUser}>
            <span>OPERATOR</span>
          </div>
        )}
      </div>
    </div>
  );
}
