import React, { useState } from 'react';
import { AVAILABLE_FONTS, useCMS } from '../../context/CMSContext';

export const CustomCanvasLayer: React.FC = () => {
  const {
    state,
    isAdminOpen,
    isAdminAuthenticated,
    isPreviewMode,
    selectedElementId,
    setSelectedElementId,
    updateCustomBlock,
  } = useCMS();

  const [editingId, setEditingId] = useState<string | null>(null);
  const isEditing = isAdminOpen && isAdminAuthenticated && !isPreviewMode;

  if (state.customBlocks.length === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {state.customBlocks.map((block) => {
        const isSelected = isEditing && selectedElementId === block.id;
        const fontCss =
          AVAILABLE_FONTS.find((f) => f.name === block.fontFamily)?.css ?? undefined;

        const handleDragStart = (e: React.PointerEvent) => {
          if (!isEditing || editingId === block.id) return;
          e.preventDefault();
          e.stopPropagation();
          setSelectedElementId(block.id);

          const startX = e.clientX;
          const startY = e.clientY;
          const origX = block.x;
          const origY = block.y;

          const onMove = (ev: PointerEvent) => {
            updateCustomBlock(block.id, {
              x: Math.round(origX + (ev.clientX - startX)),
              y: Math.round(origY + (ev.clientY - startY)),
            });
          };

          const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
          };

          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        };

        const handleScaleCorner = (e: React.PointerEvent) => {
          if (!isEditing) return;
          e.preventDefault();
          e.stopPropagation();
          const startX = e.clientX;
          const startY = e.clientY;
          const origScale = block.scale;

          const onMove = (ev: PointerEvent) => {
            const delta = (ev.clientX - startX + (ev.clientY - startY)) / 220;
            const nextScale = Math.min(3, Math.max(0.3, Number((origScale + delta).toFixed(2))));
            updateCustomBlock(block.id, { scale: nextScale });
          };

          const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
          };

          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        };

        const handleDropImage = (e: React.DragEvent) => {
          if (!isEditing || block.type !== 'image') return;
          const file = e.dataTransfer.files?.[0];
          if (file && file.type.startsWith('image/')) {
            e.preventDefault();
            e.stopPropagation();
            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result === 'string') {
                updateCustomBlock(block.id, { content: reader.result });
              }
            };
            reader.readAsDataURL(file);
          }
        };

        return (
          <div
            key={block.id}
            onPointerDown={handleDragStart}
            onDoubleClick={(e) => {
              if (!isEditing || block.type === 'image' || block.type === 'shape') return;
              e.stopPropagation();
              setEditingId(block.id);
            }}
            onDragOver={(e) => {
              if (isEditing && block.type === 'image') e.preventDefault();
            }}
            onDrop={handleDropImage}
            style={{
              left: `${block.x}px`,
              top: `${block.y}px`,
              transform: `scale(${block.scale}) rotate(${block.rotate}deg)`,
              opacity: block.opacity,
              zIndex: isSelected ? 45 : block.zIndex,
              fontFamily: fontCss,
            }}
            className={`pointer-events-auto absolute select-none ${
              isEditing ? 'cursor-grab active:cursor-grabbing' : ''
            } ${isSelected ? 'ring-2 ring-[#0D99FF] ring-offset-2' : ''}`}
          >
            {isSelected && (
              <button
                type="button"
                onPointerDown={handleScaleCorner}
                aria-label="Resize custom block"
                className="absolute -bottom-1.5 -right-1.5 z-40 h-3.5 w-3.5 cursor-nwse-resize border-2 border-[#0D99FF] bg-white"
              />
            )}

            {editingId === block.id ? (
              <input
                type="text"
                autoFocus
                value={block.content}
                onChange={(e) => updateCustomBlock(block.id, { content: e.target.value })}
                onBlur={() => setEditingId(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === 'Escape') setEditingId(null);
                }}
                className="rounded-lg border-2 border-[#0D99FF] bg-white px-2 py-1 text-slate-900 shadow-lg focus:outline-none"
                style={{ fontSize: `${block.fontSize}px`, fontWeight: block.fontWeight }}
              />
            ) : (
              <>
                {block.type === 'text' && (
                  <div
                    style={{
                      color: block.color,
                      fontSize: `${block.fontSize}px`,
                      fontWeight: block.fontWeight,
                    }}
                    className="whitespace-nowrap px-2 py-1 leading-tight"
                  >
                    {block.content}
                  </div>
                )}

                {block.type === 'badge' && (
                  <div
                    style={{
                      color: block.color,
                      backgroundColor: block.bgColor,
                      borderColor: block.borderColor,
                      borderWidth: `${block.borderWidth}px`,
                      borderRadius: `${block.borderRadius}px`,
                      fontSize: `${block.fontSize}px`,
                      fontWeight: block.fontWeight,
                    }}
                    className="px-4 py-1.5 shadow-md"
                  >
                    {block.content}
                  </div>
                )}

                {block.type === 'shape' && (
                  <div
                    style={{
                      width: `${block.width || 180}px`,
                      height: `${block.height || 120}px`,
                      backgroundColor: block.bgColor,
                      borderColor: block.borderColor,
                      borderWidth: `${block.borderWidth}px`,
                      borderStyle: block.borderWidth ? 'solid' : 'none',
                      borderRadius: `${block.borderRadius}px`,
                    }}
                    className="shadow-sm"
                  />
                )}

                {block.type === 'image' && (
                  <img
                    src={block.content}
                    alt="Custom canvas asset"
                    draggable={false}
                    style={{ borderRadius: `${block.borderRadius}px` }}
                    className="h-32 w-auto object-contain shadow-lg"
                  />
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};
