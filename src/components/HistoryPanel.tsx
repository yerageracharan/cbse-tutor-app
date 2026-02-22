import { type QAEntry } from '../store/useAppStore';

interface Props {
    history: QAEntry[];
    onClose: () => void;
}

export function HistoryPanel({ history, onClose }: Props) {
    return (
        <div className="history-panel">
            <div className="history-header">
                <div className="history-title">📋 Session History</div>
                <button className="btn btn-ghost" style={{ padding: '4px 10px', fontSize: '0.72rem' }} onClick={onClose}>✕</button>
            </div>

            <div className="history-list">
                {history.length === 0 && (
                    <div style={{ textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.82rem', padding: '32px 16px' }}>
                        No Q&A yet. Ask a question to get started! 🧠
                    </div>
                )}
                {history.map(entry => (
                    <div key={entry.id} className="history-entry">
                        <div className="history-q">🧑‍🏫 {entry.question}</div>
                        <div className="history-a">👩‍🎓 {entry.answer}</div>
                        {entry.rewardGif && (
                            <img
                                src={entry.rewardGif}
                                alt="reward"
                                className="history-reward"
                            />
                        )}
                        <div className="history-ts">
                            {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
