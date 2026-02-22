import { useStore } from '../hooks/useStore';

export function Header({ onHistoryToggle }: { onHistoryToggle: () => void }) {
    const state = useStore();

    const currentChapter = state.chapters.find(c => c.id === state.currentChapterId);

    return (
        <header className="header">
            <div className="header-logo">
                <span>✦</span>
                <span>Tutor Studio</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontFamily: 'var(--font-body)', fontWeight: 400, alignSelf: 'flex-end', marginBottom: '2px' }}>CBSE Class 10</span>
            </div>

            <div className="header-center">
                {currentChapter ? (
                    <>
                        <span className={`badge ${currentChapter.subject === 'physics' ? 'badge-phy' : 'badge-chem'}`}>
                            {currentChapter.subject === 'physics' ? '⚡' : '🧪'} {currentChapter.subject}
                        </span>
                        <span style={{ color: 'var(--text-muted)', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {currentChapter.name}
                        </span>
                    </>
                ) : (
                    <span style={{ color: 'var(--text-dim)' }}>← Select a chapter</span>
                )}
            </div>

            <div className="header-right">
                <button className="btn btn-ghost" style={{ fontSize: '0.75rem', padding: '6px 12px' }} onClick={onHistoryToggle}>
                    📋 History
                </button>
                <div className="star-counter">
                    ⭐ {state.stars} <span style={{ fontSize: '0.72rem', fontWeight: 400, color: 'var(--text-dim)' }}>stars</span>
                </div>
            </div>
        </header>
    );
}
