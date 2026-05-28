import React, { useState, useRef, useEffect } from 'react';
import { Trash2, Check, Edit2 } from 'lucide-react';
import type { CanvasCardItem } from '../data/templates';

interface CanvasCardProps {
  item: CanvasCardItem;
  onUpdateText: (text: string) => void;
  onUpdateColor: (color: string) => void;
  onUpdatePriority: (priority: 'high' | 'medium' | 'low') => void;
  onDelete: () => void;
}

const COLORS = [
  { name: 'Teal', class: 'teal', bg: 'bg-teal-500/10 border-teal-500/30 text-teal-300' },
  { name: 'Indigo', class: 'indigo', bg: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300' },
  { name: 'Rose', class: 'rose', bg: 'bg-rose-500/10 border-rose-500/30 text-rose-300' },
  { name: 'Amber', class: 'amber', bg: 'bg-amber-500/10 border-amber-500/30 text-amber-300' },
  { name: 'Purple', class: 'purple', bg: 'bg-purple-500/10 border-purple-500/30 text-purple-300' },
  { name: 'Blue', class: 'blue', bg: 'bg-blue-500/10 border-blue-500/30 text-blue-300' },
  { name: 'Emerald', class: 'emerald', bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' }
];

const PRIORITIES = [
  { value: 'high', label: 'High', color: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  { value: 'low', label: 'Low', color: 'bg-blue-500/20 text-blue-300 border-blue-500/40' }
];

export const CanvasCard: React.FC<CanvasCardProps> = ({
  item,
  onUpdateText,
  onUpdateColor,
  onUpdatePriority,
  onDelete
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);
  const [showControls, setShowControls] = useState(false);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      // Position cursor at the end of the text
      textareaRef.current.selectionStart = textareaRef.current.value.length;
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim() !== '') {
      onUpdateText(editText.trim());
      setIsEditing(false);
    } else {
      onDelete();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      setEditText(item.text);
      setIsEditing(false);
    }
  };

  const activeColor = COLORS.find(c => c.class === item.color) || COLORS[0];
  const activePriority = PRIORITIES.find(p => p.value === item.priority) || PRIORITIES[1];

  return (
    <div 
      className={`group relative rounded-xl border p-3.5 transition-all duration-300 animate-scale-in text-sm shadow-md hover:-translate-y-0.5 hover:shadow-lg ${activeColor.bg}`}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => {
        setShowControls(false);
        setIsEditing(false);
      }}
    >
      {/* Priority & Control Toolbar */}
      <div className="mb-2 flex items-center justify-between">
        {/* Priority Badge */}
        <div className="flex items-center gap-1.5">
          <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold border tracking-wider uppercase ${activePriority.color}`}>
            {activePriority.label}
          </span>
        </div>

        {/* Action Controls */}
        <div className={`flex items-center gap-1.5 transition-opacity duration-200 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
          {!isEditing ? (
            <button 
              onClick={() => setIsEditing(true)}
              className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              title="Edit text"
            >
              <Edit2 size={13} />
            </button>
          ) : (
            <button 
              onClick={handleSave}
              className="rounded p-1 text-emerald-400 hover:bg-emerald-500/20"
              title="Save changes"
            >
              <Check size={13} />
            </button>
          )}
          <button 
            onClick={onDelete}
            className="rounded p-1 text-rose-400 hover:bg-rose-500/20"
            title="Delete card"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Main Text Content */}
      {isEditing ? (
        <textarea
          ref={textareaRef}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="w-full resize-none rounded-lg border border-white/20 bg-slate-950/80 p-2 text-sm text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          rows={3}
          maxLength={200}
        />
      ) : (
        <p 
          className="text-slate-100 leading-relaxed break-words pr-2 cursor-pointer font-medium"
          onDoubleClick={() => setIsEditing(true)}
          title="Double click to edit inline"
        >
          {item.text}
        </p>
      )}

      {/* Bottom Color & Priority Picker Picker Drawer when focused/hovered */}
      <div className={`mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between transition-all duration-300 ${showControls ? 'opacity-100 h-6' : 'opacity-0 h-0 overflow-hidden'}`}>
        {/* Color Palette Selector */}
        <div className="flex gap-1">
          {COLORS.map((c) => (
            <button
              key={c.class}
              onClick={() => onUpdateColor(c.class)}
              className={`h-3.5 w-3.5 rounded-full border border-white/10 transition-transform hover:scale-125 ${
                c.class === 'teal' ? 'bg-teal-400' :
                c.class === 'indigo' ? 'bg-indigo-400' :
                c.class === 'rose' ? 'bg-rose-400' :
                c.class === 'amber' ? 'bg-amber-400' :
                c.class === 'purple' ? 'bg-purple-400' :
                c.class === 'blue' ? 'bg-blue-400' : 'bg-emerald-400'
              } ${item.color === c.class ? 'ring-1 ring-white scale-110' : ''}`}
              title={`Color: ${c.name}`}
            />
          ))}
        </div>

        {/* Fast Priority Toggler */}
        <div className="flex items-center gap-1">
          {PRIORITIES.map((p) => (
            <button
              key={p.value}
              onClick={() => onUpdatePriority(p.value as 'high' | 'medium' | 'low')}
              className={`rounded px-1 py-0.5 text-[9px] font-semibold transition-all ${
                item.priority === p.value 
                  ? 'bg-white/20 text-white border border-white/30' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {p.label[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
