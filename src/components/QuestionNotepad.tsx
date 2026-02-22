import { useState, useRef, useCallback } from 'react';
import { setState, type QAEntry } from '../store/useAppStore';
import { useStore } from '../hooks/useStore';

interface Props {
    onAssignReward: (entryId: string) => void;
}

export function QuestionNotepad({ onAssignReward }: Props) {
    const state = useStore();
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [released, setReleased] = useState(false);
    const [pendingEntryId, setPendingEntryId] = useState<string | null>(null);
    const [height, setHeight] = useState(state.notepadHeight ?? 280);
    const dragging = useRef(false);
    const startY = useRef(0);
    const startH = useRef(0);

    // Draggable resize
    const onMouseDown = useCallback((e: React.MouseEvent) => {
        dragging.current = true;
        startY.current = e.clientY;
        startH.current = height;

        const onMove = (ev: MouseEvent) => {
            if (!dragging.current) return;
            const delta = startY.current - ev.clientY;
            const newH = Math.max(160, Math.min(480, startH.current + delta));
            setHeight(newH);
            setState({ notepadHeight: newH });
        };
        const onUp = () => { dragging.current = false; window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
    }, [height]);

    function releaseQuestion() {
        if (!question.trim()) return;
        setReleased(true);
        setAnswer('');
        setPendingEntryId(null);
    }

    function submitAnswer() {
        if (!answer.trim() || !question.trim()) return;
        const entry: QAEntry = {
            id: Date.now().toString(),
            question,
            answer,
            timestamp: Date.now(),
        };
        setState(prev => ({ qaHistory: [entry, ...prev.qaHistory] }));
        setPendingEntryId(entry.id);
    }

    function handleAssignReward() {
        if (pendingEntryId) {
            onAssignReward(pendingEntryId);
        }
    }

    function newQuestion() {
        setQuestion('');
        setAnswer('');
        setReleased(false);
        setPendingEntryId(null);
    }

    const open = state.notepadOpen;

    return (
        <div className="notepad-area" style={{ height: open ? `${height}px` : 'auto' }}>
            {/* Resize Handle */}
            {open && <div className="resize-handle" onMouseDown={onMouseDown} />}

            {/* Title Bar */}
            <div className="notepad-titlebar" onMouseDown={open ? onMouseDown : undefined}>
                <div className="notepad-tabs">
                    <div className="notepad-tab">
                        🖊️ Question Notepad
                    </div>
                </div>
                <div className="notepad-spacer" />
                {released && pendingEntryId && (
                    <button className="btn btn-mint" style={{ fontSize: '0.72rem', padding: '4px 12px' }} onClick={handleAssignReward}>
                        🎁 Assign Reward
                    </button>
                )}
                {released && !pendingEntryId && (
                    <button className="btn btn-ghost" style={{ fontSize: '0.72rem', padding: '4px 12px' }} onClick={newQuestion}>
                        ＋ New Question
                    </button>
                )}
                <button
                    className="notepad-toggle"
                    onClick={() => setState({ notepadOpen: !open })}
                    title={open ? 'Collapse' : 'Expand'}
                >
                    {open ? '▾' : '▴'}
                </button>
            </div>

            {open && (
                <div className="notepad-body">
                    {/* Teacher pane */}
                    <div className="notepad-pane">
                        <div className="notepad-pane-label">
                            <span>🧑‍🏫</span> Teacher
                        </div>

                        {released ? (
                            <div className="q-released">"{question}"</div>
                        ) : (
                            <textarea
                                className="notepad-textarea teacher"
                                placeholder="Type your question here… Make them ponder! 🤔"
                                value={question}
                                onChange={e => setQuestion(e.target.value)}
                                rows={4}
                                style={{ flex: 1 }}
                            />
                        )}

                        <div className="notepad-actions">
                            {!released ? (
                                <>
                                    <button
                                        className="btn btn-primary"
                                        onClick={releaseQuestion}
                                        disabled={!question.trim()}
                                    >
                                        🚀 Release Question
                                    </button>
                                    {question.trim() && (
                                        <div className="ponder-hint">🤔 Make them think first!</div>
                                    )}
                                </>
                            ) : pendingEntryId ? (
                                <span style={{ fontSize: '0.75rem', color: 'var(--mint)' }}>
                                    ✅ Answer submitted! Assign a reward →
                                </span>
                            ) : (
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                                    Waiting for student…
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Student pane */}
                    <div className="notepad-pane">
                        <div className="notepad-pane-label">
                            <span>👩‍🎓</span> Student
                        </div>

                        {released && !pendingEntryId ? (
                            <>
                                <textarea
                                    className="notepad-textarea student"
                                    placeholder="Type your answer here…"
                                    value={answer}
                                    onChange={e => setAnswer(e.target.value)}
                                    rows={4}
                                    style={{ flex: 1 }}
                                />
                                <div className="notepad-actions">
                                    <button
                                        className="btn btn-cyan"
                                        onClick={submitAnswer}
                                        disabled={!answer.trim()}
                                    >
                                        ✓ Submit Answer
                                    </button>
                                </div>
                            </>
                        ) : released && pendingEntryId ? (
                            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 10 }}>
                                <span style={{ fontSize: '2rem' }}>🌟</span>
                                <div style={{ fontSize: '0.85rem', color: 'var(--mint)', fontWeight: 700 }}>Waiting for reward…</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Your teacher is picking something special!</div>
                            </div>
                        ) : (
                            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
                                <span style={{ fontSize: '2rem', opacity: 0.3 }}>⏳</span>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Waiting for question…</div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
