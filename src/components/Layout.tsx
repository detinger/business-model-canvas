import React, { useState } from 'react';
import { 
  Briefcase, BookOpen, BarChart2, Plus, Copy, Trash2, 
  Download, Upload, Edit3, RefreshCw
} from 'lucide-react';
import type { BusinessModelCanvas } from '../data/templates';
import { Modal } from './Modal';
import { BrandMark } from './BrandMark';
import { exportCanvasAsSvg } from '../utils/exportCanvasAsSvg';

interface LayoutProps {
  activeTab: 'creator' | 'academy' | 'dashboard';
  setActiveTab: (tab: 'creator' | 'academy' | 'dashboard') => void;
  canvases: BusinessModelCanvas[];
  activeCanvasId: string;
  onSelectCanvas: (id: string) => void;
  onAddCanvas: (name: string, description: string, industry: string) => void;
  onDeleteCanvas: (id: string) => void;
  onRenameCanvas: (id: string, newName: string) => void;
  onCloneCanvas: (id: string) => void;
  onImportCanvas: (jsonStr: string) => boolean;
  onClearCanvas: () => void;
  completedLessons: string[];
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  setActiveTab,
  canvases,
  activeCanvasId,
  onSelectCanvas,
  onAddCanvas,
  onDeleteCanvas,
  onRenameCanvas,
  onCloneCanvas,
  onImportCanvas,
  onClearCanvas,
  completedLessons,
  children
}) => {
  // Modals state
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Form states
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newInd, setNewInd] = useState('');
  
  const [renameText, setRenameText] = useState('');
  const [importJsonText, setImportJsonText] = useState('');
  const [importError, setImportError] = useState('');

  const activeCanvas = canvases.find(c => c.id === activeCanvasId) || canvases[0];

  const handleCreateCanvas = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim()) {
      onAddCanvas(newName.trim(), newDesc.trim(), newInd.trim() || 'General');
      setNewName('');
      setNewDesc('');
      setNewInd('');
      setIsNewModalOpen(false);
    }
  };

  const handleRenameCanvas = (e: React.FormEvent) => {
    e.preventDefault();
    if (renameText.trim()) {
      onRenameCanvas(activeCanvasId, renameText.trim());
      setIsRenameModalOpen(false);
    }
  };

  const handleImportCanvas = (e: React.FormEvent) => {
    e.preventDefault();
    setImportError('');
    const success = onImportCanvas(importJsonText);
    if (success) {
      setImportJsonText('');
      setIsImportModalOpen(false);
    } else {
      setImportError('Invalid JSON format. Please make sure the structure matches a Business Model Canvas object.');
    }
  };

  const exportCanvasAsJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeCanvas, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${activeCanvas.name.toLowerCase().replace(/\s+/g, '-')}-canvas.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleSvgExport = () => {
    exportCanvasAsSvg(activeCanvas);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] dark:bg-[#0b0f19] light:bg-[#f8fafc] text-slate-100 transition-colors duration-300">
      
      {/* 1. Header Navigation Bar */}
      <header className="no-print border-b border-white/5 bg-slate-900/60 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="rounded-xl shadow-lg shadow-teal-500/10">
              <BrandMark />
            </div>
            <div>
              <span className="font-extrabold text-lg text-white leading-none tracking-tight block">BMC Master</span>
              <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-400">Startup Tool &amp; Academy</span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('academy')}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide border transition-all ${
                activeTab === 'academy'
                  ? 'bg-white/5 border-white/10 text-white font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen size={14} />
              <span className="hidden sm:inline">BMC Academy</span>
              {completedLessons.length > 0 && (
                <span className="rounded-full bg-teal-500/20 px-1.5 py-0.5 text-[9px] font-bold text-teal-400 border border-teal-500/30">
                  {completedLessons.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('creator')}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide border transition-all ${
                activeTab === 'creator'
                  ? 'bg-white/5 border-white/10 text-white font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Briefcase size={14} />
              <span className="hidden sm:inline">Canvas Creator</span>
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide border transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-white/5 border-white/10 text-white font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart2 size={14} />
              <span className="hidden sm:inline">Diagnostics</span>
            </button>
          </nav>
        </div>
      </header>

      {/* 2. Workspace Control Header (Creator options) */}
      {activeTab === 'creator' && (
        <section className="no-print border-b border-white/5 bg-slate-900/20 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Active Canvas Switcher */}
            <div className="flex items-center gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-1">Active Project</span>
                <select 
                  value={activeCanvasId}
                  onChange={(e) => onSelectCanvas(e.target.value)}
                  className="rounded-xl border border-white/10 bg-slate-950 p-2.5 text-xs font-bold text-white focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 max-w-[200px] cursor-pointer"
                >
                  {canvases.map(c => (
                    <option key={c.id} value={c.id}>{c.name} {c.isTemplate ? '(Template)' : ''}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5 mt-4">
                <button
                  onClick={() => setIsNewModalOpen(true)}
                  className="rounded-xl bg-teal-500 p-2.5 text-slate-950 transition-all hover:bg-teal-400 active:scale-95 shadow-md shadow-teal-500/10"
                  title="Create New Canvas"
                >
                  <Plus size={15} />
                </button>
                <button
                  onClick={() => {
                    setRenameText(activeCanvas.name);
                    setIsRenameModalOpen(true);
                  }}
                  className="rounded-xl border border-white/10 p-2.5 text-slate-300 transition-all hover:bg-white/5 hover:text-white"
                  title="Rename Canvas"
                  disabled={activeCanvas.isTemplate}
                >
                  <Edit3 size={15} />
                </button>
                <button
                  onClick={() => onCloneCanvas(activeCanvasId)}
                  className="rounded-xl border border-white/10 p-2.5 text-slate-300 transition-all hover:bg-white/5 hover:text-white"
                  title="Clone Canvas"
                >
                  <Copy size={15} />
                </button>
                <button
                  onClick={onClearCanvas}
                  className="rounded-xl border border-white/10 p-2.5 text-amber-400 transition-all hover:bg-amber-500/15 hover:text-amber-300"
                  title="Clear all cards in canvas"
                  disabled={activeCanvas.isTemplate}
                >
                  <RefreshCw size={15} />
                </button>
                <button
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="rounded-xl border border-white/10 p-2.5 text-rose-400 transition-all hover:bg-rose-500/15 hover:text-rose-300"
                  title="Delete Canvas"
                  disabled={activeCanvas.isTemplate}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            {/* Description and Info */}
            <div className="hidden lg:block max-w-sm">
              <h2 className="text-sm font-bold text-white truncate">{activeCanvas.name} Model</h2>
              <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">{activeCanvas.description}</p>
            </div>

            {/* Export & Utility Actions */}
            <div className="flex items-center gap-2 self-end md:self-center">
              <button
                onClick={exportCanvasAsJson}
                className="flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition-all hover:bg-white/5 hover:text-white active:scale-95"
                title="Save as local JSON file"
              >
                <Download size={14} />
                <span>Export JSON</span>
              </button>

              <button
                onClick={() => setIsImportModalOpen(true)}
                className="flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition-all hover:bg-white/5 hover:text-white active:scale-95"
                title="Load JSON Canvas file"
              >
                <Upload size={14} />
                <span>Import JSON</span>
              </button>

              <button
                onClick={handleSvgExport}
                className="flex items-center gap-1.5 rounded-xl bg-slate-800 border border-white/10 px-4 py-2.5 text-xs font-bold text-teal-400 transition-all hover:bg-white/5 active:scale-95"
                title="Export canvas as SVG"
              >
                <Download size={14} />
                <span>Export SVG</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 3. Main Dynamic Content Render Shell */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Printable Canvas Info Header (Shown only during Print) */}
        <div className="hidden print:block border-b-2 border-slate-900 pb-3 mb-4">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-black text-slate-950 uppercase m-0 leading-none">Business Model Canvas</h1>
              <h2 className="text-md font-bold text-slate-700 m-0 mt-1">{activeCanvas.name}</h2>
            </div>
            <div className="text-right text-xs text-slate-500 font-medium">
              <div>Industry: {activeCanvas.industry}</div>
              <div>Date printed: {new Date().toLocaleDateString()}</div>
            </div>
          </div>
          <p className="text-[10px] text-slate-600 mt-2 leading-relaxed italic">{activeCanvas.description}</p>
        </div>

        {children}
      </main>

      {/* 4. Footer */}
      <footer className="no-print border-t border-white/5 bg-slate-950/60 py-4 text-center text-[10px] text-slate-500 uppercase tracking-widest font-semibold mt-12">
        <span>© 2026 BMC Master Academy • Design with Premium Aesthetics</span>
      </footer>

      {/* ========================================================
          MODALS PORTALS
          ======================================================== */}
      
      {/* Modal 1: New Canvas Form */}
      <Modal 
        isOpen={isNewModalOpen} 
        onClose={() => setIsNewModalOpen(false)} 
        title="Create New Business Model Canvas"
      >
        <form onSubmit={handleCreateCanvas} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Canvas Name</label>
            <input
              type="text"
              required
              placeholder="e.g. My SaaS Platform"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-2.5 text-xs text-white outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Industry Segment</label>
            <input
              type="text"
              placeholder="e.g. Travel tech, Fintech, E-commerce"
              value={newInd}
              onChange={(e) => setNewInd(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-2.5 text-xs text-white outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Brief Description</label>
            <textarea
              placeholder="Explain the basic business logic..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-2.5 text-xs text-white outline-none focus:border-teal-500 resize-none"
            />
          </div>
          <div className="flex justify-end gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => setIsNewModalOpen(false)}
              className="rounded-xl border border-white/10 px-4.5 py-2.5 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-500 px-4.5 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-400"
            >
              Create Canvas
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Rename Form */}
      <Modal
        isOpen={isRenameModalOpen}
        onClose={() => setIsRenameModalOpen(false)}
        title="Rename Business Model"
      >
        <form onSubmit={handleRenameCanvas} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Rename Canvas Title</label>
            <input
              type="text"
              required
              value={renameText}
              onChange={(e) => setRenameText(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-2.5 text-xs text-white outline-none focus:border-teal-500"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsRenameModalOpen(false)}
              className="rounded-xl border border-white/10 px-4.5 py-2.5 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-500 px-4.5 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-400"
            >
              Save Rename
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 3: Import Canvas */}
      <Modal
        isOpen={isImportModalOpen}
        onClose={() => { setIsImportModalOpen(false); setImportError(''); }}
        title="Import Canvas JSON"
      >
        <form onSubmit={handleImportCanvas} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Paste BMC Object JSON</label>
            <textarea
              required
              rows={8}
              placeholder='Paste JSON containing name, description, industry, and blocks...'
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 p-2.5 text-xs text-white outline-none focus:border-teal-500 font-mono resize-none"
            />
          </div>
          {importError && (
            <p className="text-xs font-medium text-rose-400 bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20 leading-relaxed">
              {importError}
            </p>
          )}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => { setIsImportModalOpen(false); setImportError(''); }}
              className="rounded-xl border border-white/10 px-4.5 py-2.5 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-500 px-4.5 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-400"
            >
              Import Canvas
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 4: Delete Canvas Confirm */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Canvas Deletion"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-slate-300">
            Are you absolutely sure you want to delete <span className="font-bold text-white">"{activeCanvas.name}"</span>? 
            This action cannot be undone. All custom notes and assumptions will be lost permanently.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="rounded-xl border border-white/10 px-4.5 py-2.5 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onDeleteCanvas(activeCanvasId);
                setIsDeleteModalOpen(false);
              }}
              className="rounded-xl bg-rose-500 px-4.5 py-2.5 text-xs font-bold text-white hover:bg-rose-600 shadow-md shadow-rose-500/10"
            >
              Confirm Delete
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};
