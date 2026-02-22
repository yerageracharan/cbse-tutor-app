import { useEffect } from 'react';

interface Props {
    gifUrl: string;
    label: string;
    stars: number;
    onClose: () => void;
}

const CONFETTI_COLORS = [
    '#a855f7', '#ec4899', '#22d3ee', '#34d399', '#fbbf24', '#fb923c', '#f472b6', '#60a5fa',
];

function Confetti() {
    const pieces = Array.from({ length: 60 }, (_, i) => ({
        id: i,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        left: Math.random() * 100,
        delay: Math.random() * 1.5,
        duration: 2 + Math.random() * 2,
        width: 6 + Math.random() * 8,
        height: 6 + Math.random() * 14,
        rotate: Math.random() * 360,
    }));

    return (
        <div className="confetti-container">
            {pieces.map(p => (
                <div
                    key={p.id}
                    className="confetti-piece"
                    style={{
                        left: `${p.left}%`,
                        background: p.color,
                        width: `${p.width}px`,
                        height: `${p.height}px`,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`,
                        transform: `rotate(${p.rotate}deg)`,
                    }}
                />
            ))}
        </div>
    );
}

export function RewardPopup({ gifUrl, label, stars, onClose }: Props) {
    // Close on any click or escape
    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);

    return (
        <>
            <Confetti />
            <div className="reward-popup-overlay" onClick={onClose}>
                <img
                    src={gifUrl}
                    alt={label}
                    className="reward-popup-gif"
                    onClick={e => e.stopPropagation()}
                />
                <div className="reward-popup-stars">
                    ⭐ {stars} stars!
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                    {label}
                </div>
                <div className="reward-popup-tap">Tap anywhere to close</div>
            </div>
        </>
    );
}
