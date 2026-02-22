import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { PDFViewer } from './components/PDFViewer';
import { QuestionNotepad } from './components/QuestionNotepad';
import { RewardPicker } from './components/RewardPicker';
import { RewardPopup } from './components/RewardPopup';
import { HistoryPanel } from './components/HistoryPanel';
import { setState } from './store/useAppStore';
import { useStore } from './hooks/useStore';

export default function App() {
  const state = useStore();
  const [historyOpen, setHistoryOpen] = useState(false);
  const [pendingRewardEntryId, setPendingRewardEntryId] = useState<string | null>(null);
  const [showRewardPicker, setShowRewardPicker] = useState(false);
  const [showRewardPopup, setShowRewardPopup] = useState(false);
  const [activeRewardGif, setActiveRewardGif] = useState<string>('');
  const [activeRewardLabel, setActiveRewardLabel] = useState<string>('');
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }

  const handleAssignReward = useCallback((entryId: string) => {
    setPendingRewardEntryId(entryId);
    setShowRewardPicker(true);
  }, []);

  function handleRewardSelect(gifUrl: string, label: string) {
    setShowRewardPicker(false);
    setActiveRewardGif(gifUrl);
    setActiveRewardLabel(label);

    if (pendingRewardEntryId) {
      setState(prev => ({
        qaHistory: prev.qaHistory.map(e =>
          e.id === pendingRewardEntryId ? { ...e, rewardGif: gifUrl } : e
        ),
        stars: prev.stars + 1,
      }));
    }

    setShowRewardPopup(true);
  }

  function handleRewardPopupClose() {
    setShowRewardPopup(false);
    setPendingRewardEntryId(null);
    showToast('⭐ +1 Star awarded!');
  }

  return (
    <>
      <div className="mesh-bg" />

      <div className="app-root">
        <Header onHistoryToggle={() => setHistoryOpen(h => !h)} />

        <div className="app-body">
          <Sidebar />

          <div className="main-content">
            <PDFViewer />
            <QuestionNotepad onAssignReward={handleAssignReward} />
          </div>
        </div>
      </div>

      {historyOpen && (
        <HistoryPanel
          history={state.qaHistory}
          onClose={() => setHistoryOpen(false)}
        />
      )}

      {showRewardPicker && (
        <RewardPicker
          onSelect={handleRewardSelect}
          onClose={() => setShowRewardPicker(false)}
        />
      )}

      {showRewardPopup && (
        <RewardPopup
          gifUrl={activeRewardGif}
          label={activeRewardLabel}
          stars={state.stars}
          onClose={handleRewardPopupClose}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
