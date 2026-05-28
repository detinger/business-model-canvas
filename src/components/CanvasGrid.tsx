import React, { useRef, useState } from 'react';
import { Plus, HelpCircle, FileText } from 'lucide-react';
import { CanvasCard } from './CanvasCard';
import { BlockDetail } from './BlockDetail';
import type { BusinessModelCanvas, CanvasCardItem } from '../data/templates';

interface CanvasGridProps {
  canvas: BusinessModelCanvas;
  onUpdateCanvas: (updated: BusinessModelCanvas) => void;
}

export const CanvasGrid: React.FC<CanvasGridProps> = ({ canvas, onUpdateCanvas }) => {
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const nextCardId = useRef(0);

  const addCard = (blockKey: keyof BusinessModelCanvas['blocks'], text: string, color = 'indigo', priority: 'high' | 'medium' | 'low' = 'medium') => {
    nextCardId.current += 1;

    const newCard: CanvasCardItem = {
      id: `${blockKey}-${canvas.id}-${nextCardId.current}`,
      text: text,
      color: color,
      priority: priority
    };

    const updatedBlocks = {
      ...canvas.blocks,
      [blockKey]: [...canvas.blocks[blockKey], newCard]
    };

    onUpdateCanvas({
      ...canvas,
      blocks: updatedBlocks
    });
  };

  const updateCardText = (blockKey: keyof BusinessModelCanvas['blocks'], cardId: string, newText: string) => {
    const updatedCards = canvas.blocks[blockKey].map(card => 
      card.id === cardId ? { ...card, text: newText } : card
    );

    onUpdateCanvas({
      ...canvas,
      blocks: {
        ...canvas.blocks,
        [blockKey]: updatedCards
      }
    });
  };

  const updateCardColor = (blockKey: keyof BusinessModelCanvas['blocks'], cardId: string, newColor: string) => {
    const updatedCards = canvas.blocks[blockKey].map(card => 
      card.id === cardId ? { ...card, color: newColor } : card
    );

    onUpdateCanvas({
      ...canvas,
      blocks: {
        ...canvas.blocks,
        [blockKey]: updatedCards
      }
    });
  };

  const updateCardPriority = (blockKey: keyof BusinessModelCanvas['blocks'], cardId: string, newPriority: 'high' | 'medium' | 'low') => {
    const updatedCards = canvas.blocks[blockKey].map(card => 
      card.id === cardId ? { ...card, priority: newPriority } : card
    );

    onUpdateCanvas({
      ...canvas,
      blocks: {
        ...canvas.blocks,
        [blockKey]: updatedCards
      }
    });
  };

  const deleteCard = (blockKey: keyof BusinessModelCanvas['blocks'], cardId: string) => {
    const updatedCards = canvas.blocks[blockKey].filter(card => card.id !== cardId);

    onUpdateCanvas({
      ...canvas,
      blocks: {
        ...canvas.blocks,
        [blockKey]: updatedCards
      }
    });
  };

  const renderBlock = (blockKey: keyof BusinessModelCanvas['blocks'], label: string, colorClasses: string, textHex: string) => {
    const cards = canvas.blocks[blockKey];
    
    return (
      <div className={`relative flex flex-col rounded-2xl border border-white/5 bg-slate-900/40 p-4 transition-all duration-300 backdrop-blur-sm ${colorClasses}`}>
        {/* Block Header */}
        <div className="mb-3 flex items-center justify-between">
          <button 
            onClick={() => setSelectedBlockId(blockKey)}
            className="group flex items-center gap-1.5 text-left transition-colors hover:text-white"
          >
            <span className={`text-xs font-bold uppercase tracking-wider ${textHex}`}>
              {label}
            </span>
            <HelpCircle size={13} className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400" />
          </button>

          <span className="rounded-full bg-slate-950/60 px-2 py-0.5 text-[10px] font-bold text-slate-400">
            {cards.length}
          </span>
        </div>

        {/* Cards Container with customized scrollbar */}
        <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
          {cards.map(card => (
            <CanvasCard
              key={card.id}
              item={card}
              onUpdateText={(text) => updateCardText(blockKey, card.id, text)}
              onUpdateColor={(col) => updateCardColor(blockKey, card.id, col)}
              onUpdatePriority={(pri) => updateCardPriority(blockKey, card.id, pri)}
              onDelete={() => deleteCard(blockKey, card.id)}
            />
          ))}
          {cards.length === 0 && (
            <div className="flex h-24 flex-col items-center justify-center rounded-xl border border-dashed border-white/5 bg-slate-950/20 text-center text-xs text-slate-500">
              <p>Double click here or click "+" to add a card</p>
            </div>
          )}
        </div>

        {/* Block Toolbar */}
        <div className="mt-3 flex items-center gap-1.5 border-t border-white/5 pt-2">
          <button
            onClick={() => addCard(blockKey, "New card draft", "indigo", "medium")}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-white/5 py-1.5 text-[11px] font-semibold text-slate-300 transition-all hover:bg-white/10 hover:text-white active:scale-95"
          >
            <Plus size={12} />
            <span>Add Card</span>
          </button>
          
          <button
            onClick={() => setSelectedBlockId(blockKey)}
            className="rounded-lg bg-white/5 p-1.5 text-slate-400 transition-all hover:bg-white/10 hover:text-white active:scale-95"
            title="Block Guidelines & Ideas"
          >
            <FileText size={12} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="relative flex flex-1 flex-col h-full print-area">
      {/* 2D Landscape BMC Grid System */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5 lg:grid-rows-2 flex-1 print-grid">
        
        {/* Key Partners */}
        <div className="lg:col-span-1 lg:row-span-2 flex">
          <div className="flex-1 flex">
            {renderBlock('kp', 'Key Partners (KP)', 'glow-emerald', 'text-teal-400')}
          </div>
        </div>

        {/* Key Activities & Key Resources Column */}
        <div className="lg:col-span-1 lg:row-span-2 flex flex-col gap-4">
          <div className="flex-1 flex">
            {renderBlock('ka', 'Key Activities (KA)', 'glow-indigo', 'text-indigo-400')}
          </div>
          <div className="flex-1 flex">
            {renderBlock('kr', 'Key Resources (KR)', 'glow-rose', 'text-rose-400')}
          </div>
        </div>

        {/* Value Propositions */}
        <div className="lg:col-span-1 lg:row-span-2 flex">
          <div className="flex-1 flex">
            {renderBlock('vp', 'Value Propositions (VP)', 'glow-indigo border-indigo-500/20', 'text-indigo-300')}
          </div>
        </div>

        {/* Customer Relationships & Channels Column */}
        <div className="lg:col-span-1 lg:row-span-2 flex flex-col gap-4">
          <div className="flex-1 flex">
            {renderBlock('cr', 'Customer Relationships (CR)', 'glow-rose', 'text-purple-400')}
          </div>
          <div className="flex-1 flex">
            {renderBlock('ch', 'Channels (CH)', 'glow-indigo', 'text-blue-400')}
          </div>
        </div>

        {/* Customer Segments */}
        <div className="lg:col-span-1 lg:row-span-2 flex">
          <div className="flex-1 flex">
            {renderBlock('cs', 'Customer Segments (CS)', 'glow-rose border-rose-500/20', 'text-rose-400')}
          </div>
        </div>
      </div>

      {/* Cost & Revenues Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-shrink-0 print-grid">
        {renderBlock('cost', 'Cost Structure (C$)', 'glow-rose', 'text-red-400')}
        {renderBlock('revenue', 'Revenue Streams ($)', 'glow-emerald border-emerald-500/20', 'text-emerald-400')}
      </div>

      {/* Side Guidelines Drawer */}
      {selectedBlockId && (
        <BlockDetail
          isOpen={selectedBlockId !== null}
          blockId={selectedBlockId}
          onClose={() => setSelectedBlockId(null)}
          onAddCard={(text, color, priority) => {
            if (selectedBlockId) {
              addCard(selectedBlockId as keyof BusinessModelCanvas['blocks'], text, color, priority);
            }
          }}
        />
      )}
    </div>
  );
};
