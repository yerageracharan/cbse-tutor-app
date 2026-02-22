import { useState, useMemo } from 'react';
import { REWARDS, CATEGORY_LABELS, getGifUrl, type RewardCategory } from '../data/rewards';

interface Props {
    onSelect: (gifUrl: string, label: string) => void;
    onClose: () => void;
}

const ALL_CATS: (RewardCategory | 'all')[] = ['all', 'kdrama', 'books', 'roast', 'science', 'celebration'];

export function RewardPicker({ onSelect, onClose }: Props) {
    const [search, setSearch] = useState('');
    const [cat, setCat] = useState<RewardCategory | 'all'>('all');

    const filtered = useMemo(() => {
        return REWARDS.filter(r => {
            const matchCat = cat === 'all' || r.category === cat;
            const matchSearch = !search || r.label.toLowerCase().includes(search.toLowerCase());
            return matchCat && matchSearch;
        });
    }, [cat, search]);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <div className="modal-title">🎁 Pick a Reward</div>
                    <button className="modal-close" onClick={onClose}>✕ Close</button>
                </div>

                <div className="modal-search">
                    <input
                        className="modal-search-input"
                        placeholder="Search gifs... (e.g. 'daebak', 'genius', 'roasted')"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        autoFocus
                    />
                </div>

                <div style={{ padding: '10px 20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 6, flexWrap: 'wrap', flexShrink: 0 }}>
                    {ALL_CATS.map(c => (
                        <button
                            key={c}
                            className={`cat-btn ${cat === c ? 'active' : ''}`}
                            onClick={() => setCat(c)}
                        >
                            {c === 'all' ? '✨ All' : CATEGORY_LABELS[c as RewardCategory]}
                        </button>
                    ))}
                </div>

                <div style={{ padding: '8px 20px 4px', fontSize: '0.72rem', color: 'var(--text-dim)', flexShrink: 0 }}>
                    {filtered.length} rewards available
                </div>

                <div className="modal-grid">
                    {filtered.map(reward => (
                        <div
                            key={reward.id}
                            className="reward-item"
                            onClick={() => onSelect(getGifUrl(reward.giphyId), reward.label)}
                            title={reward.label}
                        >
                            <img
                                src={getGifUrl(reward.giphyId)}
                                alt={reward.label}
                                loading="lazy"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={e => {
                                    (e.target as HTMLImageElement).src = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><rect width='100' height='100' fill='%231a1a35'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='32'>🎁</text></svg>`;
                                }}
                            />
                            <div className="reward-item-label">{reward.label}</div>
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-dim)', padding: '40px', fontSize: '0.9rem' }}>
                            No rewards found. Try a different search! 🔍
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
