import { useState, useEffect, useCallback } from 'react';
import { appState, subscribe, type AppState } from '../store/useAppStore';

export function useStore(): AppState {
    const [state, setState_] = useState<AppState>({ ...appState });
    const update = useCallback(() => setState_({ ...appState }), []);
    useEffect(() => subscribe(update), [update]);
    return state;
}
