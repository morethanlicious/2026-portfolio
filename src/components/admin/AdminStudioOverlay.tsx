import React, { useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Eye,
  EyeOff,
  Folder,
  Hand,
  Image as ImageIcon,
  Layers,
  Lock,
  LogOut,
  Maximize2,
  MousePointer,
  Plus,
  Redo2,
  RotateCcw,
  Save,
  Sliders,
  Sparkles,
  Square,
  Tag,
  Trash2,
  Type,
  Undo2,
  Unlock,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AVAILABLE_FONTS, DEFAULT_TRANSFORM, RegisteredLayer, useCMS } from '../../context/CMSContext';
import { ProjectItem } from '../../types/portfolio';

type InspectorTab = 'design' | 'content' | 'security';
type ContentSection = 'hero' | 'about' | 'projects' | 'experience';

function readImageAsDataUrl(file: File, onLoad: (url: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onLoad(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export const AdminStudioOverlay: React.FC<{ onNotify: (msg: string) => void }> = ({
  onNotify,
}) => {
  const {
    state,
    isPreviewMode,
    selectedElementId,
    registeredLayers,
    canvasZoom,
    isPanTool,
    canUndo,
    canRedo,
    setIsPreviewMode,
    setSelectedElementId,
    setCanvasZoom,
    setIsPanTool,
    resetCamera,
    setIsAdminOpen,
    logoutAdmin,
    updateState,
    updateTransform,
    addCustomBlock,
    updateCustomBlock,
    duplicateCustomBlock,
    deleteCustomBlock,
    undo,
    redo,
    saveToStorage,
    resetToDefault,
    exportJSON,
    importJSON,
  } = useCMS();

  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('design');
  const [contentSection, setContentSection] = useState<ContentSection>('hero');
  const [layerSearch, setLayerSearch] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [newPasscode, setNewPasscode] = useState('');
  const [showPanels, setShowPanels] = useState(true);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'group-navbar': true,
    'group-hero': true,
    'group-about': true,
    'group-experience': true,
    'group-footer': true,
  });
  const importInputRef = useRef<HTMLInputElement>(null);

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !(prev[id] ?? true) }));
  };

  const selectAndScrollToLayer = (id: string) => {
    setSelectedElementId(id);
    const el = document.querySelector(`[data-figma-id="${id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const selectedCustomBlock = state.customBlocks.find((b) => b.id === selectedElementId);
  const selectedLayerTransform =
    selectedElementId && !selectedCustomBlock
      ? state.transforms[selectedElementId] ?? DEFAULT_TRANSFORM
      : null;

  const filteredLayers = registeredLayers.filter((l) =>
    l.label.toLowerCase().includes(layerSearch.toLowerCase())
  );

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const ok = importJSON(reader.result);
        onNotify(ok ? 'Konfigurasi JSON berhasil diimpor!' : 'File JSON tidak valid.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePortraitDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      readImageAsDataUrl(file, (url) => {
        updateState((prev) => ({
          ...prev,
          profile: { ...prev.profile, portraitUrl: url },
        }));
        onNotify('Foto profil berhasil diperbarui!');
      });
    }
  };

  return (
    <>
      {/* Top Figma Studio Bar */}
      <div className="fixed inset-x-0 top-0 z-[110] flex h-12 items-center justify-between border-b border-slate-800 bg-[#18181B] px-3 text-xs text-white shadow-xl">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 font-extrabold tracking-tight">
            <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>rangga. studio</span>
          </span>

          {!isPreviewMode && (
            <>
              <div className="hidden items-center gap-0.5 border-l border-slate-700 pl-2 sm:flex">
                <button
                  type="button"
                  onClick={undo}
                  disabled={!canUndo}
                  title="Undo (Ctrl+Z)"
                  className="rounded-lg p-1.5 text-slate-200 hover:bg-white/10 disabled:opacity-30"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={redo}
                  disabled={!canRedo}
                  title="Redo (Ctrl+Y)"
                  className="rounded-lg p-1.5 text-slate-200 hover:bg-white/10 disabled:opacity-30"
                >
                  <Redo2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="hidden items-center gap-1 border-l border-slate-700 pl-2 md:flex">
                <button
                  type="button"
                  onClick={() => addCustomBlock('text')}
                  className="flex items-center gap-1 rounded-lg px-2 py-1.5 font-semibold text-slate-200 hover:bg-white/10"
                >
                  <Type className="h-3.5 w-3.5" />
                  <span>Text</span>
                </button>
                <button
                  type="button"
                  onClick={() => addCustomBlock('badge')}
                  className="flex items-center gap-1 rounded-lg px-2 py-1.5 font-semibold text-slate-200 hover:bg-white/10"
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span>Badge</span>
                </button>
                <button
                  type="button"
                  onClick={() => addCustomBlock('shape')}
                  className="flex items-center gap-1 rounded-lg px-2 py-1.5 font-semibold text-slate-200 hover:bg-white/10"
                >
                  <Square className="h-3.5 w-3.5" />
                  <span>Shape</span>
                </button>
                <button
                  type="button"
                  onClick={() => addCustomBlock('image')}
                  className="flex items-center gap-1 rounded-lg px-2 py-1.5 font-semibold text-slate-200 hover:bg-white/10"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Image</span>
                </button>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Camera Zoom Controls */}
          {!isPreviewMode && (
            <div className="hidden items-center gap-0.5 rounded-lg border border-slate-700 bg-slate-900 px-1 py-0.5 md:flex">
              <button
                type="button"
                onClick={() => setIsPanTool((p) => !p)}
                title={isPanTool ? 'Select / Move Tool (V)' : 'Hand / Pan Camera Tool (H)'}
                className={`rounded p-1 transition-colors ${
                  isPanTool ? 'bg-[#0D99FF] text-white' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                {isPanTool ? <Hand className="h-3.5 w-3.5" /> : <MousePointer className="h-3.5 w-3.5" />}
              </button>
              <span className="mx-0.5 h-3.5 w-px bg-slate-700" />
              <button
                type="button"
                onClick={() => setCanvasZoom((z) => Math.max(0.35, Number((z - 0.1).toFixed(2))))}
                title="Zoom Out"
                className="rounded p-1 text-slate-300 hover:bg-white/10"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={resetCamera}
                title="Reset Camera (100%)"
                className="min-w-[44px] rounded px-1 py-0.5 text-center font-mono text-[11px] font-semibold text-slate-200 hover:bg-white/10"
              >
                {Math.round(canvasZoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setCanvasZoom((z) => Math.min(2, Number((z + 0.1).toFixed(2))))}
                title="Zoom In"
                className="rounded p-1 text-slate-300 hover:bg-white/10"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setCanvasZoom(0.75)}
                title="Fit to Screen (75%)"
                className="rounded p-1 text-slate-300 hover:bg-white/10"
              >
                <Maximize2 className="h-3 w-3" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowPanels((prev) => !prev)}
            className="rounded-lg border border-slate-700 px-2.5 py-1.5 font-semibold text-slate-300 hover:bg-white/10 lg:hidden"
          >
            {showPanels ? 'Hide UI' : 'Panels'}
          </button>

          <button
            type="button"
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-semibold transition-colors ${
              isPreviewMode
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-700 text-slate-200 hover:bg-white/10'
            }`}
          >
            {isPreviewMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isPreviewMode ? 'Exit Preview' : 'Preview'}</span>
          </button>

          <button
            type="button"
            onClick={exportJSON}
            title="Export JSON"
            className="hidden items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 font-semibold text-slate-200 hover:bg-white/10 sm:flex"
          >
            <Download className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            title="Import JSON"
            className="hidden items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 font-semibold text-slate-200 hover:bg-white/10 sm:flex"
          >
            <Upload className="h-3.5 w-3.5" />
          </button>
          <input
            ref={importInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => {
              resetToDefault();
              onNotify('Website dikembalikan ke pengaturan awal.');
            }}
            title="Reset ke default"
            className="flex items-center gap-1 rounded-lg border border-slate-700 px-2 py-1.5 font-semibold text-slate-300 hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              saveToStorage();
              onNotify('Semua perubahan tersimpan!');
            }}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-bold text-white"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAdminOpen(false)}
            title="Tutup Studio"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:bg-white/10"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Left Sidebar: Figma Layers */}
      {!isPreviewMode && showPanels && (
        <aside className="fixed bottom-4 left-3 top-14 z-[105] hidden w-60 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#18181B]/95 text-xs text-slate-200 shadow-2xl backdrop-blur-xl xl:flex">
          <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2.5 font-bold text-white">
            <span className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              Layers
            </span>
            <span className="text-[10px] font-light text-slate-400">
              {registeredLayers.length + state.customBlocks.length}
            </span>
          </div>

          <div className="border-b border-slate-800 p-2">
            <input
              type="text"
              value={layerSearch}
              onChange={(e) => setLayerSearch(e.target.value)}
              placeholder="Cari layer..."
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[11px] text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="flex-1 space-y-0.5 overflow-y-auto p-2">
            {(() => {
              const renderLayerNode = (layer: RegisteredLayer, depth = 0): React.ReactNode => {
                const t = state.transforms[layer.id] ?? DEFAULT_TRANSFORM;
                const isSelected = selectedElementId === layer.id;
                const children = registeredLayers.filter((l) => l.parentId === layer.id);
                const hasChildren = children.length > 0 || layer.isGroup;
                const isExpanded = expandedGroups[layer.id] ?? true;

                return (
                  <div key={layer.id}>
                    <div
                      onClick={() => selectAndScrollToLayer(layer.id)}
                      style={{ paddingLeft: `${depth * 12 + 6}px` }}
                      className={`flex cursor-pointer items-center justify-between rounded-lg py-1.5 pr-2 transition-colors ${
                        isSelected
                          ? 'bg-[#0D99FF] text-white'
                          : 'text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-1">
                        {hasChildren ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleGroup(layer.id);
                            }}
                            className="shrink-0 rounded p-0.5 hover:bg-white/15"
                          >
                            {isExpanded ? (
                              <ChevronDown className="h-3 w-3" />
                            ) : (
                              <ChevronRight className="h-3 w-3" />
                            )}
                          </button>
                        ) : (
                          <span className="w-4 shrink-0" />
                        )}
                        {hasChildren ? (
                          <Folder className="h-3 w-3 shrink-0 opacity-75" />
                        ) : (
                          <Square className="h-2.5 w-2.5 shrink-0 opacity-50" />
                        )}
                        <span className="truncate text-[11px] font-medium">{layer.label}</span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            updateTransform(layer.id, { locked: !t.locked });
                          }}
                          aria-label={`Lock ${layer.label}`}
                          className="opacity-70 hover:opacity-100"
                        >
                          {t.locked ? (
                            <Lock className="h-3 w-3" />
                          ) : (
                            <Unlock className="h-3 w-3 opacity-40" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            updateTransform(layer.id, { visible: !t.visible });
                          }}
                          aria-label={`Toggle visibility ${layer.label}`}
                          className="opacity-80 hover:opacity-100"
                        >
                          {t.visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                        </button>
                      </div>
                    </div>

                    {hasChildren && isExpanded && (
                      <div>{children.map((child) => renderLayerNode(child, depth + 1))}</div>
                    )}
                  </div>
                );
              };

              if (layerSearch.trim()) {
                return filteredLayers.map((layer) => renderLayerNode(layer, 0));
              }

              const rootLayers = registeredLayers.filter(
                (l) => !l.parentId || !registeredLayers.some((p) => p.id === l.parentId)
              );
              return rootLayers.map((layer) => renderLayerNode(layer, 0));
            })()}

            {state.customBlocks.length > 0 && (
              <div className="pt-2">
                <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Custom Canvas
                </div>
                {state.customBlocks.map((block) => {
                  const isSelected = selectedElementId === block.id;
                  return (
                    <div
                      key={block.id}
                      onClick={() => setSelectedElementId(block.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 ${
                        isSelected
                          ? 'bg-[#0D99FF] text-white'
                          : 'text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <span className="truncate text-[11px] font-medium">
                        {block.type.toUpperCase()}: {(block.content || 'Shape').slice(0, 14)}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            duplicateCustomBlock(block.id);
                          }}
                          title="Duplicate"
                          className="opacity-80 hover:opacity-100"
                        >
                          <Copy className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteCustomBlock(block.id);
                          }}
                          aria-label="Hapus custom block"
                          className="text-rose-400 hover:text-rose-300"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Right Sidebar: Figma Inspector */}
      {!isPreviewMode && showPanels && (
        <aside className="fixed bottom-4 right-3 top-14 z-[105] flex w-[310px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#18181B]/95 text-xs text-slate-200 shadow-2xl backdrop-blur-xl sm:w-80">
          {/* Inspector Tabs */}
          <div className="grid grid-cols-3 border-b border-slate-800 p-1.5">
            {(
              [
                { key: 'design', label: 'Design', icon: Sliders },
                { key: 'content', label: 'Content', icon: Type },
                { key: 'security', label: 'Admin', icon: Lock },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = inspectorTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setInspectorTab(tab.key)}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 font-semibold transition-colors ${
                    active ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-4">
            {/* TAB 1: DESIGN */}
            {inspectorTab === 'design' && (
              <>
                {!selectedElementId && (
                  <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3 text-[11px] text-slate-400">
                    Klik elemen mana saja di halaman untuk memindahkan, mengubah font, ukuran, warna, border, atau mengganti gambarnya. Double-click teks untuk edit langsung!
                  </div>
                )}

                {/* Selected Built-in Element Inspector */}
                {selectedLayerTransform && selectedElementId && (
                  <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/75 p-3">
                    <div className="flex items-center justify-between">
                      <span className="truncate font-bold text-white">
                        {registeredLayers.find((l) => l.id === selectedElementId)?.label ??
                          selectedElementId}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateTransform(selectedElementId, DEFAULT_TRANSFORM)}
                        className="text-[11px] text-sky-400 hover:underline"
                      >
                        Reset
                      </button>
                    </div>

                    {/* Position & Transform */}
                    <div className="grid grid-cols-3 gap-1.5">
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">X</span>
                        <input
                          type="number"
                          value={selectedLayerTransform.x}
                          onChange={(e) =>
                            updateTransform(selectedElementId, { x: Number(e.target.value) })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Y</span>
                        <input
                          type="number"
                          value={selectedLayerTransform.y}
                          onChange={(e) =>
                            updateTransform(selectedElementId, { y: Number(e.target.value) })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Scale</span>
                        <input
                          type="number"
                          step="0.05"
                          min="0.4"
                          max="2.2"
                          value={selectedLayerTransform.scale}
                          onChange={(e) =>
                            updateTransform(selectedElementId, { scale: Number(e.target.value) })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Rotate °</span>
                        <input
                          type="number"
                          value={selectedLayerTransform.rotate}
                          onChange={(e) =>
                            updateTransform(selectedElementId, { rotate: Number(e.target.value) })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Z-Index</span>
                        <input
                          type="number"
                          value={selectedLayerTransform.zIndex}
                          onChange={(e) =>
                            updateTransform(selectedElementId, { zIndex: Number(e.target.value) })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Padding</span>
                        <input
                          type="number"
                          value={selectedLayerTransform.padding ?? 0}
                          onChange={(e) =>
                            updateTransform(selectedElementId, { padding: Number(e.target.value) })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                    </div>

                    {/* Opacity */}
                    <label className="block space-y-1">
                      <span className="text-[10px] text-slate-400">
                        Opacity ({Math.round(selectedLayerTransform.opacity * 100)}%)
                      </span>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.05"
                        value={selectedLayerTransform.opacity}
                        onChange={(e) =>
                          updateTransform(selectedElementId, { opacity: Number(e.target.value) })
                        }
                        className="w-full accent-sky-500"
                      />
                    </label>

                    {/* Per-Element Typography */}
                    <div className="space-y-2 border-t border-slate-800 pt-2.5">
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        Element Typography
                      </span>
                      <select
                        value={selectedLayerTransform.fontFamily ?? ''}
                        onChange={(e) =>
                          updateTransform(selectedElementId, {
                            fontFamily: e.target.value || undefined,
                          })
                        }
                        className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1.5 text-white"
                      >
                        <option value="">Inherit Global Font</option>
                        {AVAILABLE_FONTS.map((f) => (
                          <option key={f.name} value={f.name}>
                            {f.name}
                          </option>
                        ))}
                      </select>

                      <div className="grid grid-cols-3 gap-1.5">
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-slate-400">Size (px)</span>
                          <input
                            type="number"
                            placeholder="auto"
                            value={selectedLayerTransform.fontSize ?? ''}
                            onChange={(e) =>
                              updateTransform(selectedElementId, {
                                fontSize: e.target.value ? Number(e.target.value) : undefined,
                              })
                            }
                            className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                          />
                        </label>
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-slate-400">Weight</span>
                          <select
                            value={selectedLayerTransform.fontWeight ?? ''}
                            onChange={(e) =>
                              updateTransform(selectedElementId, {
                                fontWeight: e.target.value ? Number(e.target.value) : undefined,
                              })
                            }
                            className="w-full rounded-md border border-slate-700 bg-slate-950 px-1 py-1 text-white"
                          >
                            <option value="">Auto</option>
                            {[300, 400, 500, 600, 700, 800].map((w) => (
                              <option key={w} value={w}>
                                {w}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-slate-400">Spacing</span>
                          <input
                            type="number"
                            step="0.5"
                            placeholder="0"
                            value={selectedLayerTransform.letterSpacing ?? ''}
                            onChange={(e) =>
                              updateTransform(selectedElementId, {
                                letterSpacing: e.target.value ? Number(e.target.value) : undefined,
                              })
                            }
                            className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                          />
                        </label>
                      </div>

                      {/* Text Align & Text Color */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex rounded-md border border-slate-700 bg-slate-950 p-0.5">
                          {(['left', 'center', 'right'] as const).map((align) => (
                            <button
                              key={align}
                              type="button"
                              onClick={() =>
                                updateTransform(selectedElementId, { textAlign: align })
                              }
                              className={`rounded p-1 ${
                                selectedLayerTransform.textAlign === align
                                  ? 'bg-[#0D99FF] text-white'
                                  : 'text-slate-400'
                              }`}
                            >
                              {align === 'left' && <AlignLeft className="h-3.5 w-3.5" />}
                              {align === 'center' && <AlignCenter className="h-3.5 w-3.5" />}
                              {align === 'right' && <AlignRight className="h-3.5 w-3.5" />}
                            </button>
                          ))}
                        </div>
                        <label className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-400">Text</span>
                          <input
                            type="color"
                            value={selectedLayerTransform.color ?? '#060D14'}
                            onChange={(e) =>
                              updateTransform(selectedElementId, { color: e.target.value })
                            }
                            className="h-6 w-7 cursor-pointer rounded bg-transparent"
                          />
                        </label>
                      </div>
                    </div>

                    {/* Fill, Border & Radius */}
                    <div className="space-y-2 border-t border-slate-800 pt-2.5">
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        Fill &amp; Stroke
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950 px-2 py-1">
                          <span className="text-[10px] text-slate-400">Fill</span>
                          <input
                            type="color"
                            value={selectedLayerTransform.backgroundColor ?? '#ffffff'}
                            onChange={(e) =>
                              updateTransform(selectedElementId, {
                                backgroundColor: e.target.value,
                              })
                            }
                            className="h-5 w-6 cursor-pointer rounded bg-transparent"
                          />
                        </label>
                        <label className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950 px-2 py-1">
                          <span className="text-[10px] text-slate-400">Border</span>
                          <input
                            type="color"
                            value={selectedLayerTransform.borderColor ?? '#0284C7'}
                            onChange={(e) =>
                              updateTransform(selectedElementId, { borderColor: e.target.value })
                            }
                            className="h-5 w-6 cursor-pointer rounded bg-transparent"
                          />
                        </label>
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-slate-400">Border W</span>
                          <input
                            type="number"
                            min="0"
                            value={selectedLayerTransform.borderWidth ?? 0}
                            onChange={(e) =>
                              updateTransform(selectedElementId, {
                                borderWidth: Number(e.target.value),
                              })
                            }
                            className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                          />
                        </label>
                        <label className="space-y-0.5">
                          <span className="text-[10px] text-slate-400">Radius</span>
                          <input
                            type="number"
                            min="0"
                            value={selectedLayerTransform.borderRadius ?? 0}
                            onChange={(e) =>
                              updateTransform(selectedElementId, {
                                borderRadius: Number(e.target.value),
                              })
                            }
                            className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                          />
                        </label>
                      </div>
                    </div>

                    {/* Image Override */}
                    <div className="space-y-1.5 border-t border-slate-800 pt-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-slate-400">
                          Replace With Image
                        </span>
                        {selectedLayerTransform.imageOverride && (
                          <button
                            type="button"
                            onClick={() =>
                              updateTransform(selectedElementId, { imageOverride: undefined })
                            }
                            className="text-[10px] text-rose-400 hover:underline"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                      <label className="block cursor-pointer rounded-lg border border-dashed border-slate-700 p-2 text-center text-[10px] text-slate-400 hover:border-sky-400">
                        Drop gambar ke elemen atau klik di sini
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              readImageAsDataUrl(f, (url) =>
                                updateTransform(selectedElementId, { imageOverride: url })
                              );
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                )}

                {/* Selected Custom Block Properties */}
                {selectedCustomBlock && (
                  <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/75 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">
                        Custom {selectedCustomBlock.type.toUpperCase()}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => duplicateCustomBlock(selectedCustomBlock.id)}
                          className="text-[11px] text-sky-400 hover:underline"
                        >
                          Duplicate
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteCustomBlock(selectedCustomBlock.id)}
                          className="text-[11px] text-rose-400 hover:underline"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>

                    {selectedCustomBlock.type === 'image' ? (
                      <label className="block cursor-pointer rounded-xl border border-dashed border-slate-600 p-3 text-center hover:border-sky-400">
                        <span className="text-[11px] text-slate-300">
                          Klik / Drop gambar baru
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              readImageAsDataUrl(f, (url) =>
                                updateCustomBlock(selectedCustomBlock.id, { content: url })
                              );
                            }
                          }}
                        />
                      </label>
                    ) : selectedCustomBlock.type !== 'shape' ? (
                      <input
                        type="text"
                        value={selectedCustomBlock.content}
                        onChange={(e) =>
                          updateCustomBlock(selectedCustomBlock.id, { content: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-white"
                      />
                    ) : null}

                    <div className="grid grid-cols-3 gap-1.5">
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">X</span>
                        <input
                          type="number"
                          value={selectedCustomBlock.x}
                          onChange={(e) =>
                            updateCustomBlock(selectedCustomBlock.id, { x: Number(e.target.value) })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Y</span>
                        <input
                          type="number"
                          value={selectedCustomBlock.y}
                          onChange={(e) =>
                            updateCustomBlock(selectedCustomBlock.id, { y: Number(e.target.value) })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Scale</span>
                        <input
                          type="number"
                          step="0.1"
                          min="0.3"
                          max="3"
                          value={selectedCustomBlock.scale}
                          onChange={(e) =>
                            updateCustomBlock(selectedCustomBlock.id, {
                              scale: Number(e.target.value),
                            })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Rotate °</span>
                        <input
                          type="number"
                          value={selectedCustomBlock.rotate}
                          onChange={(e) =>
                            updateCustomBlock(selectedCustomBlock.id, {
                              rotate: Number(e.target.value),
                            })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Radius</span>
                        <input
                          type="number"
                          value={selectedCustomBlock.borderRadius}
                          onChange={(e) =>
                            updateCustomBlock(selectedCustomBlock.id, {
                              borderRadius: Number(e.target.value),
                            })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                      <label className="space-y-0.5">
                        <span className="text-[10px] text-slate-400">Font px</span>
                        <input
                          type="number"
                          value={selectedCustomBlock.fontSize}
                          onChange={(e) =>
                            updateCustomBlock(selectedCustomBlock.id, {
                              fontSize: Number(e.target.value),
                            })
                          }
                          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                        />
                      </label>
                    </div>

                    <select
                      value={selectedCustomBlock.fontFamily}
                      onChange={(e) =>
                        updateCustomBlock(selectedCustomBlock.id, { fontFamily: e.target.value })
                      }
                      className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1.5 text-white"
                    >
                      {AVAILABLE_FONTS.map((f) => (
                        <option key={f.name} value={f.name}>
                          {f.name}
                        </option>
                      ))}
                    </select>

                    <div className="grid grid-cols-2 gap-2">
                      <label className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950 px-2 py-1">
                        <span className="text-[10px] text-slate-400">Color</span>
                        <input
                          type="color"
                          value={selectedCustomBlock.color}
                          onChange={(e) =>
                            updateCustomBlock(selectedCustomBlock.id, { color: e.target.value })
                          }
                          className="h-5 w-6 cursor-pointer rounded bg-transparent"
                        />
                      </label>
                      <label className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950 px-2 py-1">
                        <span className="text-[10px] text-slate-400">Fill</span>
                        <input
                          type="color"
                          value={
                            selectedCustomBlock.bgColor === 'transparent'
                              ? '#0284C7'
                              : selectedCustomBlock.bgColor
                          }
                          onChange={(e) =>
                            updateCustomBlock(selectedCustomBlock.id, { bgColor: e.target.value })
                          }
                          className="h-5 w-6 cursor-pointer rounded bg-transparent"
                        />
                      </label>
                    </div>
                  </div>
                )}

                {/* Global Typography */}
                <div className="space-y-3 border-t border-slate-800 pt-4">
                  <h4 className="font-bold text-white">Global Typography</h4>
                  <label className="block space-y-1">
                    <span className="text-[10px] text-slate-400">Font Family</span>
                    <select
                      value={state.typography.fontFamily}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          typography: { ...prev.typography, fontFamily: e.target.value },
                        }))
                      }
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-white"
                    >
                      {AVAILABLE_FONTS.map((f) => (
                        <option key={f.name} value={f.name}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1">
                    <span className="text-[10px] text-slate-400">
                      Base Font Scale ({Math.round(state.typography.fontSizeScale * 100)}%)
                    </span>
                    <input
                      type="range"
                      min="0.85"
                      max="1.2"
                      step="0.02"
                      value={state.typography.fontSizeScale}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          typography: {
                            ...prev.typography,
                            fontSizeScale: Number(e.target.value),
                          },
                        }))
                      }
                      className="w-full accent-sky-500"
                    />
                  </label>
                </div>

                {/* Global Theme Colors */}
                <div className="space-y-3 border-t border-slate-800 pt-4">
                  <h4 className="font-bold text-white">Theme Palette</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { key: 'accent', label: 'Primary Accent' },
                        { key: 'accentSecondary', label: 'Secondary' },
                        { key: 'accentLight', label: 'Light Accent' },
                        { key: 'accentSoft', label: 'Soft Tint' },
                        { key: 'background', label: 'Canvas BG' },
                        { key: 'ink', label: 'Ink Text' },
                      ] as const
                    ).map((item) => (
                      <label
                        key={item.key}
                        className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 p-1.5"
                      >
                        <input
                          type="color"
                          value={state.theme[item.key]}
                          onChange={(e) =>
                            updateState((prev) => ({
                              ...prev,
                              theme: { ...prev.theme, [item.key]: e.target.value },
                            }))
                          }
                          className="h-6 w-6 shrink-0 cursor-pointer rounded bg-transparent"
                        />
                        <span className="truncate text-[10px] text-slate-300">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: CONTENT */}
            {inspectorTab === 'content' && (
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-900 p-1 text-[10px] font-semibold">
                  {(['hero', 'about', 'projects', 'experience'] as const).map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => setContentSection(sec)}
                      className={`rounded-lg py-1.5 capitalize ${
                        contentSection === sec
                          ? 'bg-[#0D99FF] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {sec}
                    </button>
                  ))}
                </div>

                {contentSection === 'hero' && (
                  <div className="space-y-3">
                    <label className="block space-y-1">
                      <span className="text-[10px] text-slate-400">Headline Title</span>
                      <input
                        type="text"
                        value={state.profile.headlineTitle}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            profile: { ...p.profile, headlineTitle: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-white"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[10px] text-slate-400">Badge Year / Highlight</span>
                      <input
                        type="text"
                        value={state.profile.headlineBadge}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            profile: { ...p.profile, headlineBadge: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-white"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[10px] text-slate-400">Tagline</span>
                      <input
                        type="text"
                        value={state.profile.headlineTagline}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            profile: { ...p.profile, headlineTagline: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-white"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[10px] text-slate-400">Availability Badge</span>
                      <input
                        type="text"
                        value={state.profile.availability}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            profile: { ...p.profile, availability: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-white"
                      />
                    </label>
                  </div>
                )}

                {contentSection === 'about' && (
                  <div className="space-y-3">
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handlePortraitDrop}
                      className="rounded-xl border border-dashed border-slate-600 bg-slate-900/60 p-3 text-center hover:border-sky-400"
                    >
                      <p className="text-[11px] font-semibold text-slate-200">
                        Drag &amp; Drop Foto Profil di sini
                      </p>
                      <label className="mt-1.5 inline-block cursor-pointer text-[11px] text-sky-400 hover:underline">
                        atau pilih file gambar
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              readImageAsDataUrl(f, (url) => {
                                updateState((p) => ({
                                  ...p,
                                  profile: { ...p.profile, portraitUrl: url },
                                }));
                                onNotify('Foto profil diperbarui!');
                              });
                            }
                          }}
                        />
                      </label>
                    </div>

                    <label className="block space-y-1">
                      <span className="text-[10px] text-slate-400">Nama Lengkap</span>
                      <input
                        type="text"
                        value={state.profile.fullName}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            profile: { ...p.profile, fullName: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-white"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[10px] text-slate-400">Role</span>
                      <input
                        type="text"
                        value={state.profile.aboutRole}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            profile: { ...p.profile, aboutRole: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-white"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[10px] text-slate-400">Bio</span>
                      <textarea
                        rows={4}
                        value={state.profile.bio}
                        onChange={(e) =>
                          updateState((p) => ({
                            ...p,
                            profile: { ...p.profile, bio: e.target.value },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-white"
                      />
                    </label>

                    <div className="space-y-2 border-t border-slate-800 pt-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        Hard Skills
                      </span>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          placeholder="Tambah skill..."
                          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-white"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!newSkill.trim()) return;
                            updateState((p) => ({
                              ...p,
                              hardSkills: [
                                ...p.hardSkills,
                                { name: newSkill.trim(), group: 'Custom' },
                              ],
                            }));
                            setNewSkill('');
                          }}
                          className="rounded-lg bg-[#0D99FF] px-2.5 py-1 font-bold text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {state.hardSkills.map((sk) => (
                          <span
                            key={sk.name}
                            className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-0.5 text-[10px]"
                          >
                            {sk.name}
                            <button
                              type="button"
                              onClick={() =>
                                updateState((p) => ({
                                  ...p,
                                  hardSkills: p.hardSkills.filter((s) => s.name !== sk.name),
                                }))
                              }
                              className="text-rose-400"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {contentSection === 'projects' && (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => {
                        const newProj: ProjectItem = {
                          id: `proj-${Date.now()}`,
                          title: 'New Creative Project',
                          client: 'Client Name',
                          category: 'Graphic Design',
                          year: '2026',
                          shortDesc: 'Deskripsi singkat proyek baru.',
                          fullDesc: 'Deskripsi lengkap proyek baru.',
                          role: 'Creative Designer',
                          tools: ['Adobe Photoshop', 'Figma'],
                          deliverables: ['Visual Assets'],
                          accentGradient: 'from-sky-500/30 via-blue-500/20 to-slate-900',
                          badgeText: 'NEW PROJECT',
                        };
                        updateState((p) => ({ ...p, projects: [newProj, ...p.projects] }));
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0D99FF] py-2 font-bold text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Tambah Proyek</span>
                    </button>

                    {state.projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) =>
                              updateState((p) => ({
                                ...p,
                                projects: p.projects.map((item) =>
                                  item.id === proj.id ? { ...item, title: e.target.value } : item
                                ),
                              }))
                            }
                            className="flex-1 rounded bg-slate-950 px-2 py-1 font-semibold text-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateState((p) => ({
                                ...p,
                                projects: p.projects.filter((item) => item.id !== proj.id),
                              }))
                            }
                            className="text-rose-400 hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={proj.shortDesc}
                          onChange={(e) =>
                            updateState((p) => ({
                              ...p,
                              projects: p.projects.map((item) =>
                                item.id === proj.id
                                  ? { ...item, shortDesc: e.target.value }
                                  : item
                              ),
                            }))
                          }
                          className="w-full rounded bg-slate-950 px-2 py-1 text-[11px] text-slate-300"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {contentSection === 'experience' && (
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold uppercase text-slate-400">
                      Work Experience ({state.workExperience.length})
                    </span>
                    {state.workExperience.map((exp) => (
                      <div
                        key={exp.id}
                        className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-2.5"
                      >
                        <input
                          type="text"
                          value={exp.title}
                          onChange={(e) =>
                            updateState((p) => ({
                              ...p,
                              workExperience: p.workExperience.map((item) =>
                                item.id === exp.id ? { ...item, title: e.target.value } : item
                              ),
                            }))
                          }
                          className="w-full rounded bg-slate-950 px-2 py-1 font-semibold text-white"
                        />
                        <input
                          type="text"
                          value={exp.period}
                          onChange={(e) =>
                            updateState((p) => ({
                              ...p,
                              workExperience: p.workExperience.map((item) =>
                                item.id === exp.id ? { ...item, period: e.target.value } : item
                              ),
                            }))
                          }
                          className="w-full rounded bg-slate-950 px-2 py-1 text-[11px] text-slate-300"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: ADMIN SECURITY */}
            {inspectorTab === 'security' && (
              <div className="space-y-4">
                <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <h4 className="font-bold text-white">Ganti Passcode Admin</h4>
                  <input
                    type="password"
                    value={newPasscode}
                    onChange={(e) => setNewPasscode(e.target.value)}
                    placeholder="Passcode baru..."
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newPasscode.trim().length < 4) {
                        onNotify('Passcode minimal 4 karakter.');
                        return;
                      }
                      updateState((p) => ({ ...p, adminPasscode: newPasscode.trim() }));
                      setNewPasscode('');
                      onNotify('Passcode admin diperbarui!');
                    }}
                    className="w-full rounded-lg bg-[#0D99FF] py-2 font-bold text-white"
                  >
                    Simpan Passcode
                  </button>
                </div>

                <button
                  type="button"
                  onClick={logoutAdmin}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 py-2.5 font-bold text-rose-300 hover:bg-rose-500/20"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Keluar dari Admin Studio</span>
                </button>
              </div>
            )}
          </div>
        </aside>
      )}
    </>
  );
};
