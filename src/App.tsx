import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Layout } from './components/Layout';
import { CanvasGrid } from './components/CanvasGrid';
import { LearningHub } from './components/LearningHub';
import { Dashboard } from './components/Dashboard';
import { TEMPLATES, type BusinessModelCanvas } from './data/templates';

const STARTER_CANVAS: BusinessModelCanvas = {
  id: "starter-canvas",
  name: "My Business Model",
  description: "Create your own innovative business model canvas from scratch. Use the sidebar tips for inspiration.",
  industry: "General Tech",
  isTemplate: false,
  blocks: {
    kp: [],
    ka: [],
    kr: [],
    vp: [],
    cr: [],
    ch: [],
    cs: [],
    cost: [],
    revenue: []
  }
};

const INITIAL_CANVASES = [...TEMPLATES, STARTER_CANVAS];

function App() {
  const [activeTab, setActiveTab] = useState<'creator' | 'academy' | 'dashboard'>('academy');
  
  // Custom localStorage hooks
  const [canvases, setCanvases] = useLocalStorage<BusinessModelCanvas[]>('bmc_canvases', INITIAL_CANVASES);
  const [activeCanvasId, setActiveCanvasId] = useLocalStorage<string>('bmc_active_id', 'airbnb');
  const [completedLessons, setCompletedLessons] = useLocalStorage<string[]>('bmc_completed_lessons', []);

  const activeCanvas = canvases.find(c => c.id === activeCanvasId) || canvases[0];

  const handleUpdateCanvas = (updatedCanvas: BusinessModelCanvas) => {
    setCanvases(prev => prev.map(c => c.id === updatedCanvas.id ? updatedCanvas : c));
  };

  const handleSelectCanvas = (id: string) => {
    setActiveCanvasId(id);
  };

  const handleAddCanvas = (name: string, description: string, industry: string) => {
    const newCanvas: BusinessModelCanvas = {
      id: `canvas-${Date.now()}`,
      name,
      description: description || "Custom Business Model Canvas",
      industry: industry || "General",
      isTemplate: false,
      blocks: {
        kp: [], ka: [], kr: [], vp: [], cr: [], ch: [], cs: [], cost: [], revenue: []
      }
    };
    
    setCanvases(prev => [...prev, newCanvas]);
    setActiveCanvasId(newCanvas.id);
  };

  const handleDeleteCanvas = (id: string) => {
    const canvasToDelete = canvases.find(c => c.id === id);
    if (canvasToDelete?.isTemplate) return; // Prevent deleting templates

    const remaining = canvases.filter(c => c.id !== id);
    setCanvases(remaining);
    
    // Switch active ID to a template if deleted
    if (activeCanvasId === id) {
      setActiveCanvasId(remaining[0].id);
    }
  };

  const handleRenameCanvas = (id: string, newName: string) => {
    const target = canvases.find(c => c.id === id);
    if (target?.isTemplate) return; // Prevent renaming templates

    setCanvases(prev => prev.map(c => c.id === id ? { ...c, name: newName } : c));
  };

  const handleCloneCanvas = (id: string) => {
    const target = canvases.find(c => c.id === id);
    if (!target) return;

    const cloned: BusinessModelCanvas = {
      ...target,
      id: `canvas-clone-${Date.now()}`,
      name: `${target.name} (Copy)`,
      isTemplate: false, // Clones are always custom, editable
      blocks: JSON.parse(JSON.stringify(target.blocks)) // Deep copy cards
    };

    setCanvases(prev => [...prev, cloned]);
    setActiveCanvasId(cloned.id);
  };

  const handleImportCanvas = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      
      // Basic schema validation
      if (!parsed.name || !parsed.blocks) return false;
      
      const blocksKeys = ['kp', 'ka', 'kr', 'vp', 'cr', 'ch', 'cs', 'cost', 'revenue'];
      const hasAllBlocks = blocksKeys.every(k => Array.isArray(parsed.blocks[k]));
      if (!hasAllBlocks) return false;

      const importedCanvas: BusinessModelCanvas = {
        id: `canvas-import-${Date.now()}`,
        name: parsed.name,
        description: parsed.description || "Imported Business Model Canvas",
        industry: parsed.industry || "General",
        isTemplate: false,
        blocks: parsed.blocks
      };

      setCanvases(prev => [...prev, importedCanvas]);
      setActiveCanvasId(importedCanvas.id);
      return true;
    } catch {
      return false;
    }
  };

  const handleClearCanvas = () => {
    const target = canvases.find(c => c.id === activeCanvasId);
    if (!target || target.isTemplate) return; // Prevent clearing templates

    const cleared: BusinessModelCanvas = {
      ...target,
      blocks: {
        kp: [], ka: [], kr: [], vp: [], cr: [], ch: [], cs: [], cost: [], revenue: []
      }
    };
    handleUpdateCanvas(cleared);
  };

  const handleMasterLesson = (lessonId: string) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
    }
  };

  const handleSetActiveTab = (tab: 'creator' | 'academy' | 'dashboard') => {
    setActiveTab(tab);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  return (
    <Layout
      activeTab={activeTab}
      setActiveTab={handleSetActiveTab}
      canvases={canvases}
      activeCanvasId={activeCanvasId}
      onSelectCanvas={handleSelectCanvas}
      onAddCanvas={handleAddCanvas}
      onDeleteCanvas={handleDeleteCanvas}
      onRenameCanvas={handleRenameCanvas}
      onCloneCanvas={handleCloneCanvas}
      onImportCanvas={handleImportCanvas}
      onClearCanvas={handleClearCanvas}
      completedLessons={completedLessons}
    >
      <div className="flex-1 flex flex-col h-full">
        {activeTab === 'creator' && (
          <CanvasGrid 
            canvas={activeCanvas} 
            onUpdateCanvas={handleUpdateCanvas} 
          />
        )}
        
        {activeTab === 'academy' && (
          <LearningHub 
            completedLessons={completedLessons} 
            onMasterLesson={handleMasterLesson} 
          />
        )}
        
        {activeTab === 'dashboard' && (
          <Dashboard 
            canvas={activeCanvas} 
          />
        )}
      </div>
    </Layout>
  );
}

export default App;
