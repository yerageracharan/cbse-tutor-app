import { useState, useRef } from 'react';
import { Document, Page } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { NCERT_CHAPTERS } from '../data/ncert';
import { setState } from '../store/useAppStore';
import { useStore } from '../hooks/useStore';

type ViewMode = 'library' | 'pdf';

export function PDFViewer() {
    const state = useStore();
    const [numPages, setNumPages] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [scale, setScale] = useState(1.0);
    const [viewMode, setViewMode] = useState<ViewMode>('library');
    const [ncertTab, setNcertTab] = useState<'physics' | 'chemistry'>('physics');
    const [pdfError, setPdfError] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const filteredChapters = NCERT_CHAPTERS.filter(c => c.subject === ncertTab);

    function onDocLoad({ numPages }: { numPages: number }) {
        setNumPages(numPages);
        setCurrentPage(1);
        setPdfError(false);
    }

    function openNCERTChapter(url: string) {
        setPdfError(false);
        setState({ pdfUrl: url, pdfFile: null });
        setViewMode('pdf');
        setCurrentPage(1);
        setNumPages(0);
    }

    function openChapterExternal(ncertUrl: string) {
        window.open(ncertUrl, '_blank');
    }

    function handleFileOpen(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setState({ pdfUrl: url, pdfFile: file });
        setViewMode('pdf');
        setCurrentPage(1);
        setNumPages(0);
        setPdfError(false);
    }

    const pdfSource = state.pdfUrl;

    return (
        <div className="pdf-area">
            {/* Toolbar */}
            <div className="pdf-toolbar">
                <button
                    className={`btn ${viewMode === 'library' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => setViewMode('library')}
                >📚 NCERT Library</button>

                <button
                    className={`btn ${viewMode === 'pdf' ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => pdfSource && setViewMode('pdf')}
                    disabled={!pdfSource}
                >📄 Viewer</button>

                <div style={{ flex: 1 }} />

                {/* Open custom PDF */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    style={{ display: 'none' }}
                    onChange={handleFileOpen}
                />
                <button className="btn btn-ghost" onClick={() => fileInputRef.current?.click()}>
                    📂 Open PDF
                </button>

                {viewMode === 'pdf' && pdfSource && (
                    <>
                        <div className="pdf-page-controls">
                            <button
                                className="pdf-page-btn"
                                disabled={currentPage <= 1}
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            >‹</button>
                            <span>{currentPage} / {numPages || '—'}</span>
                            <button
                                className="pdf-page-btn"
                                disabled={currentPage >= numPages}
                                onClick={() => setCurrentPage(p => Math.min(numPages, p + 1))}
                            >›</button>
                        </div>
                        <button className="pdf-page-btn" onClick={() => setScale(s => Math.max(0.5, s - 0.2))}>−</button>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', minWidth: '36px', textAlign: 'center' }}>{Math.round(scale * 100)}%</span>
                        <button className="pdf-page-btn" onClick={() => setScale(s => Math.min(2.5, s + 0.2))}>+</button>
                    </>
                )}
            </div>

            {/* NCERT Library View */}
            {viewMode === 'library' && (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    {/* Subject tabs */}
                    <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
                        <button
                            className={`sidebar-tab ${ncertTab === 'physics' ? 'active-phy' : ''}`}
                            style={{ flex: 'none', padding: '10px 24px', borderRadius: 0 }}
                            onClick={() => setNcertTab('physics')}
                        >⚡ Physics</button>
                        <button
                            className={`sidebar-tab ${ncertTab === 'chemistry' ? 'active-chem' : ''}`}
                            style={{ flex: 'none', padding: '10px 24px', borderRadius: 0 }}
                            onClick={() => setNcertTab('chemistry')}
                        >🧪 Chemistry</button>
                        <div style={{ flex: 1 }} />
                        <div style={{ display: 'flex', alignItems: 'center', paddingRight: 16, fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                            NCERT Class 10 Science — Official Textbook Chapters
                        </div>
                    </div>

                    <div className="ncert-grid">
                        {filteredChapters.map(ch => (
                            <div key={ch.id} className={`ncert-card ncert-card-${ch.subject}`}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <span className={`badge badge-${ch.subject === 'physics' ? 'phy' : 'chem'}`}>
                                        Ch {ch.chapter}
                                    </span>
                                </div>
                                <div className="ncert-card-title">{ch.title}</div>
                                <div className="ncert-card-meta">
                                    <button
                                        className={`ncert-view-btn ncert-view-btn-${ch.subject}`}
                                        onClick={() => openNCERTChapter(ch.pdfUrl)}
                                    >
                                        📖 Open in Viewer
                                    </button>
                                    <button
                                        className="btn btn-ghost"
                                        style={{ fontSize: '0.65rem', padding: '3px 8px' }}
                                        onClick={() => openChapterExternal(ch.ncertUrl)}
                                        title="Open on NCERT website"
                                    >↗ NCERT</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* PDF Viewer */}
            {viewMode === 'pdf' && (
                <div className="pdf-container">
                    {pdfSource ? (
                        pdfError ? (
                            <div className="pdf-placeholder">
                                <div className="pdf-placeholder-icon">⚠️</div>
                                <h3>Couldn't load PDF in viewer</h3>
                                <p>NCERT's server may block direct embedding. Click the ↗ NCERT button to open it on their website instead.</p>
                                <button className="btn btn-primary" onClick={() => setViewMode('library')}>← Back to Library</button>
                            </div>
                        ) : (
                            <Document
                                file={pdfSource}
                                onLoadSuccess={onDocLoad}
                                onLoadError={() => { setPdfError(true); }}
                                loading={
                                    <div className="pdf-placeholder">
                                        <div className="pdf-placeholder-icon" style={{ animation: 'pulse 1s infinite' }}>📄</div>
                                        <p>Loading PDF…</p>
                                    </div>
                                }
                            >
                                <Page
                                    pageNumber={currentPage}
                                    scale={scale}
                                    renderTextLayer={true}
                                    renderAnnotationLayer={true}
                                />
                            </Document>
                        )
                    ) : (
                        <div className="pdf-placeholder">
                            <div className="pdf-placeholder-icon">📄</div>
                            <h3>No PDF open</h3>
                            <p>Go to NCERT Library and open a chapter, or click "Open PDF" to load your own file.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
