import { useState } from 'react';
import { useStore } from '../hooks/useStore';
import { setState } from '../store/useAppStore';
import type { ChapterStatus } from '../store/useAppStore';

const STATUS_CYCLE: ChapterStatus[] = ['not-started', 'pondering', 'in-progress', 'mastered'];

const STATUS_ICONS: Record<ChapterStatus, string> = {
    'not-started': '⬜',
    'pondering': '🤔',
    'in-progress': '📖',
    'mastered': '🏆',
};

const STATUS_LABELS: Record<ChapterStatus, string> = {
    'not-started': 'Not Started',
    'pondering': 'Pondering',
    'in-progress': 'In Progress',
    'mastered': 'Mastered',
};

type SidebarTab = 'physics' | 'chemistry';

export function Sidebar() {
    const state = useStore();
    const [tab, setTab] = useState<SidebarTab>('physics');

    const chapters = state.chapters.filter(c => c.subject === tab);
    const mastered = chapters.filter(c => c.status === 'mastered').length;
    const pct = chapters.length ? Math.round((mastered / chapters.length) * 100) : 0;

    function cycleStatus(id: string, currentStatus: ChapterStatus) {
        const idx = STATUS_CYCLE.indexOf(currentStatus);
        const next = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
        setState(prev => ({
            chapters: prev.chapters.map(c => c.id === id ? { ...c, status: next } : c),
        }));
    }

    return (
        <aside className="sidebar">
            <div className="sidebar-tabs">
                <button
                    className={`sidebar-tab ${tab === 'physics' ? 'active-phy' : ''}`}
                    onClick={() => setTab('physics')}
                >⚡ Physics</button>
                <button
                    className={`sidebar-tab ${tab === 'chemistry' ? 'active-chem' : ''}`}
                    onClick={() => setTab('chemistry')}
                >🧪 Chem</button>
            </div>

            <div className="sidebar-list">
                {chapters.map(ch => (
                    <div
                        key={ch.id}
                        className={`sidebar-chapter ${state.currentChapterId === ch.id ? (tab === 'physics' ? 'active-phy' : 'active-chem') : ''}`}
                        onClick={() => setState({ currentChapterId: ch.id })}
                    >
                        <div className="sidebar-chapter-name">{ch.name}</div>
                        <div className="sidebar-chapter-meta">
                            <span className="chapter-num">Ch {ch.id.split('-')[1]}</span>
                            <button
                                className={`status-cycle-btn badge badge-${ch.status}`}
                                title="Click to change status"
                                onClick={e => { e.stopPropagation(); cycleStatus(ch.id, ch.status); }}
                            >
                                {STATUS_ICONS[ch.status]} {STATUS_LABELS[ch.status]}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="sidebar-progress">
                <div className="progress-label">{tab === 'physics' ? '⚡ Physics' : '🧪 Chemistry'} — {pct}% mastered</div>
                <div className="progress-bar">
                    <div
                        className={`progress-fill ${tab === 'physics' ? 'progress-fill-phy' : 'progress-fill-chem'}`}
                        style={{ width: `${pct}%` }}
                    />
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                    {mastered} / {chapters.length} chapters
                </div>
            </div>
        </aside>
    );
}
