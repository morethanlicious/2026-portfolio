import React, { useEffect, useRef, useState } from 'react';
import { Lock, Move } from 'lucide-react';
import { AVAILABLE_FONTS, DEFAULT_TRANSFORM, useCMS } from '../../context/CMSContext';

interface FigmaElementWrapperProps {
  id: string;
  label: string;
  parentId?: string;
  isGroup?: boolean;
  children: React.ReactNode;
  className?: string;
  editableText?: string;
  onTextChange?: (nextText: string) => void;
}

export const FigmaElementWrapper: React.FC<FigmaElementWrapperProps> = ({
  id,
  label,
  parentId,
  isGroup = false,
  children,
  className = '',
  editableText,
  onTextChange,
}) => {
  const {
    state,
    isAdminOpen,
    isAdminAuthenticated,
    isPreviewMode,
    selectedElementId,
    canvasZoom,
    isPanTool,
    setSelectedElementId,
    registerLayer,
    updateTransform,
  } = useCMS();

  const [isEditingText, setIsEditingText] = useState(false);
  const [draftText, setDraftText] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    registerLayer(id, label, parentId, isGroup);
  }, [id, label, parentId, isGroup, registerLayer]);

  const t = state.transforms[id] ?? DEFAULT_TRANSFORM;
  const isEditing = isAdminOpen && isAdminAuthenticated && !isPreviewMode;
  const isSelected = isEditing && selectedElementId === id;
  const effectiveZoom = isEditing ? canvasZoom : 1;

  if (!t.visible && !isEditing) {
    return null;
  }

  const startMove = (e: React.PointerEvent) => {
    if (!isEditing || isEditingText || isPanTool) return;
    e.stopPropagation();
    setSelectedElementId(id);
    if (t.locked) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = t.x;
    const origY = t.y;
    let moved = false;

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startX) / effectiveZoom;
      const dy = (ev.clientY - startY) / effectiveZoom;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
      if (!moved) return;
      updateTransform(id, {
        x: Math.round(origX + dx),
        y: Math.round(origY + dy),
      });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleScaleCorner = (corner: 'nw' | 'ne' | 'sw' | 'se', e: React.PointerEvent) => {
    if (!isEditing || t.locked || isPanTool) return;
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const origScale = t.scale;
    const xSign = corner === 'ne' || corner === 'se' ? 1 : -1;
    const ySign = corner === 'sw' || corner === 'se' ? 1 : -1;

    const onMove = (ev: PointerEvent) => {
      const dx = ((ev.clientX - startX) / effectiveZoom) * xSign;
      const dy = ((ev.clientY - startY) / effectiveZoom) * ySign;
      const delta = (dx + dy) / 260;
      const nextScale = Math.min(2.2, Math.max(0.4, Number((origScale + delta).toFixed(2))));
      updateTransform(id, { scale: nextScale });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (!isEditing || t.locked || isPanTool) return;
    if (editableText === undefined && t.textOverride === undefined) return;
    e.stopPropagation();
    setDraftText(t.textOverride ?? editableText ?? '');
    setIsEditingText(true);
    window.setTimeout(() => inputRef.current?.focus(), 20);
  };

  const commitTextEdit = () => {
    setIsEditingText(false);
    if (onTextChange) {
      onTextChange(draftText);
    } else {
      updateTransform(id, { textOverride: draftText });
    }
  };

  const handleDropImage = (e: React.DragEvent) => {
    if (!isEditing) return;
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      e.preventDefault();
      e.stopPropagation();
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          updateTransform(id, { imageOverride: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const fontCss = t.fontFamily
    ? AVAILABLE_FONTS.find((f) => f.name === t.fontFamily)?.css
    : undefined;

  const customStyle: React.CSSProperties = {
    transform: `translate3d(${t.x}px, ${t.y}px, 0) scale(${t.scale}) rotate(${t.rotate}deg)`,
    opacity: t.visible ? t.opacity : 0.22,
    zIndex: isSelected ? 40 : t.zIndex,
    transformOrigin: 'center center',
    fontFamily: fontCss,
    fontSize: t.fontSize ? `${t.fontSize}px` : undefined,
    fontWeight: t.fontWeight,
    letterSpacing: t.letterSpacing !== undefined ? `${t.letterSpacing}px` : undefined,
    lineHeight: t.lineHeight,
    textAlign: t.textAlign,
    color: t.color,
    backgroundColor: t.backgroundColor,
    borderColor: t.borderColor,
    borderWidth: t.borderWidth !== undefined ? `${t.borderWidth}px` : undefined,
    borderStyle: t.borderWidth ? 'solid' : undefined,
    borderRadius: t.borderRadius !== undefined ? `${t.borderRadius}px` : undefined,
    padding: t.padding !== undefined ? `${t.padding}px` : undefined,
  };

  return (
    <div
      data-figma-id={id}
      onPointerDown={startMove}
      onClick={(e) => {
        if (!isEditing || isPanTool) return;
        e.stopPropagation();
        setSelectedElementId(id);
      }}
      onDoubleClick={handleDoubleClick}
      onDragOver={(e) => {
        if (isEditing) e.preventDefault();
      }}
      onDrop={handleDropImage}
      style={customStyle}
      className={`relative transition-shadow ${
        isEditing && !isPanTool
          ? `${t.locked ? 'cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'} ${
              isSelected
                ? 'ring-2 ring-[#0D99FF] ring-offset-2'
                : 'hover:ring-1 hover:ring-[#0D99FF]/60'
            }`
          : ''
      } ${className}`}
    >
      {isSelected && (
        <div className="pointer-events-none absolute -top-6 left-0 z-40 flex items-center gap-1 rounded-t-md bg-[#0D99FF] px-2 py-0.5 text-[10px] font-bold text-white shadow">
          {t.locked ? <Lock className="h-2.5 w-2.5" /> : <Move className="h-2.5 w-2.5" />}
          <span className="whitespace-nowrap">{label}</span>
        </div>
      )}

      {isSelected && !t.locked && (
        <>
          <button
            type="button"
            onPointerDown={(e) => handleScaleCorner('nw', e)}
            aria-label={`Resize ${label} top-left`}
            className="absolute -left-1.5 -top-1.5 z-40 h-3 w-3 cursor-nwse-resize border-2 border-[#0D99FF] bg-white hover:scale-125"
          />
          <button
            type="button"
            onPointerDown={(e) => handleScaleCorner('ne', e)}
            aria-label={`Resize ${label} top-right`}
            className="absolute -right-1.5 -top-1.5 z-40 h-3 w-3 cursor-nesw-resize border-2 border-[#0D99FF] bg-white hover:scale-125"
          />
          <button
            type="button"
            onPointerDown={(e) => handleScaleCorner('sw', e)}
            aria-label={`Resize ${label} bottom-left`}
            className="absolute -bottom-1.5 -left-1.5 z-40 h-3 w-3 cursor-nesw-resize border-2 border-[#0D99FF] bg-white hover:scale-125"
          />
          <button
            type="button"
            onPointerDown={(e) => handleScaleCorner('se', e)}
            aria-label={`Resize ${label} bottom-right`}
            className="absolute -bottom-1.5 -right-1.5 z-40 h-3 w-3 cursor-nwse-resize border-2 border-[#0D99FF] bg-white hover:scale-125"
          />
        </>
      )}

      {isEditingText ? (
        <textarea
          ref={inputRef}
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          onBlur={commitTextEdit}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              commitTextEdit();
            }
            if (e.key === 'Escape') {
              setIsEditingText(false);
            }
          }}
          rows={Math.min(6, Math.max(2, Math.ceil(draftText.length / 40)))}
          className="w-full min-w-[200px] rounded-lg border-2 border-[#0D99FF] bg-white/95 p-2 text-sm font-semibold text-slate-900 shadow-xl focus:outline-none"
        />
      ) : t.imageOverride ? (
        <img
          src={t.imageOverride}
          alt={label}
          className="h-auto w-full rounded-xl object-cover"
        />
      ) : (
        children
      )}
    </div>
  );
};
