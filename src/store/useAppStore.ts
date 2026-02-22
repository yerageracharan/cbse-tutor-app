// ─── App State Store ──────────────────────────────────────────
// Lightweight pub/sub store persisted to localStorage.
// No external state library needed.

export type ChapterStatus = 'not-started' | 'pondering' | 'in-progress' | 'mastered';

export interface Chapter {
    id: string;
    subject: 'physics' | 'chemistry';
    name: string;
    status: ChapterStatus;
}

export interface QAEntry {
    id: string;
    question: string;
    answer: string;
    timestamp: number;
    rewardGif?: string;
}

export interface AppState {
    chapters: Chapter[];
    qaHistory: QAEntry[];
    stars: number;
    currentChapterId: string | null;
    pdfUrl: string | null;
    pdfFile: File | null;
    notepadOpen: boolean;
    notepadHeight: number;
}

const DEFAULT_CHAPTERS: Chapter[] = [
    // Physics
    { id: 'phy-1', subject: 'physics', name: 'Light — Reflection & Refraction', status: 'not-started' },
    { id: 'phy-2', subject: 'physics', name: 'Human Eye & Colourful World', status: 'not-started' },
    { id: 'phy-3', subject: 'physics', name: 'Electricity', status: 'not-started' },
    { id: 'phy-4', subject: 'physics', name: 'Magnetic Effects of Electric Current', status: 'not-started' },
    { id: 'phy-5', subject: 'physics', name: 'Sources of Energy', status: 'not-started' },
    // Chemistry
    { id: 'chem-1', subject: 'chemistry', name: 'Chemical Reactions & Equations', status: 'not-started' },
    { id: 'chem-2', subject: 'chemistry', name: 'Acids, Bases & Salts', status: 'not-started' },
    { id: 'chem-3', subject: 'chemistry', name: 'Metals & Non-metals', status: 'not-started' },
    { id: 'chem-4', subject: 'chemistry', name: 'Carbon & its Compounds', status: 'not-started' },
    { id: 'chem-5', subject: 'chemistry', name: 'Periodic Classification of Elements', status: 'not-started' },
];

function loadState(): Partial<AppState> {
    try {
        const raw = localStorage.getItem('tutor-app-state');
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function saveState(state: AppState) {
    try {
        // Don't persist runtime-only fields
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { pdfFile, pdfUrl, ...rest } = state;
        localStorage.setItem('tutor-app-state', JSON.stringify(rest));
    } catch {
        // ignore quota errors
    }
}

const saved = loadState();

export const appState: AppState = {
    chapters: (saved.chapters as Chapter[]) ?? DEFAULT_CHAPTERS,
    qaHistory: (saved.qaHistory as QAEntry[]) ?? [],
    stars: (saved.stars as number) ?? 0,
    currentChapterId: (saved.currentChapterId as string | null) ?? null,
    pdfUrl: null,
    pdfFile: null,
    notepadOpen: true,
    notepadHeight: (saved.notepadHeight as number) ?? 280,
};

// ─── Pub/Sub ──────────────────────────────────────────────────
type Listener = () => void;
const listeners = new Set<Listener>();

export function getState(): AppState {
    return appState;
}

export function setState(partial: Partial<AppState> | ((prev: AppState) => Partial<AppState>)) {
    const update = typeof partial === 'function' ? partial(appState) : partial;
    Object.assign(appState, update);
    saveState(appState);
    listeners.forEach(l => l());
}

export function subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
}
