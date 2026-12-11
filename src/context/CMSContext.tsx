import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  CERTIFICATIONS,
  HARD_SKILLS,
  ORGANIZATIONS,
  PROFILE_DATA,
  PROJECTS,
  WORK_EXPERIENCE,
} from '../data/portfolioData';
import {
  CustomCanvasBlock,
  ElementTransform,
  PortfolioCMSState,
} from '../types/cms';
import { Language } from '../data/translations';
import {
  BackendSyncStatus,
  clearSessionPasscode,
  fetchRemotePortfolio,
  resetRemotePortfolio,
  saveRemotePortfolio,
  setSessionPasscode,
} from '../lib/apiClient';

const STORAGE_KEY = 'rangga_portfolio_cms_v2';

export const AVAILABLE_FONTS = [
  { name: 'Plus Jakarta Sans', css: '"Plus Jakarta Sans", system-ui, sans-serif' },
  { name: 'Space Grotesk', css: '"Space Grotesk", system-ui, sans-serif' },
  { name: 'Outfit', css: '"Outfit", system-ui, sans-serif' },
  { name: 'Inter', css: '"Inter", system-ui, sans-serif' },
  { name: 'Playfair Display', css: '"Playfair Display", Georgia, serif' },
  { name: 'JetBrains Mono', css: '"JetBrains Mono", monospace' },
  { name: 'Silkscreen', css: '"Silkscreen", monospace' },
];

export const DEFAULT_TRANSFORM: ElementTransform = {
  x: 0,
  y: 0,
  scale: 1,
  rotate: 0,
  opacity: 1,
  zIndex: 1,
  visible: true,
  locked: false,
};

export const INITIAL_CMS_STATE: PortfolioCMSState = {
  profile: {
    brandLogo: PROFILE_DATA.brandLogo,
    fullName: PROFILE_DATA.fullName,
    headlineTitle: 'Portfolio',
    headlineBadge: '2026',
    headlineTagline: "Let's create impactful visual works together",
    headlineRole: PROFILE_DATA.headlineRole,
    aboutRole: PROFILE_DATA.aboutRole,
    aboutPill: 'media & creative',
    aboutHeadingPrefix: 'Menggabungkan logika ',
    aboutHeadingHighlight1: 'Teknik Informatika',
    aboutHeadingMiddle: ' dengan estetika ',
    aboutHeadingHighlight2: 'Industri Kreatif.',
    availability: PROFILE_DATA.availability,
    bio: PROFILE_DATA.bio,
    portraitUrl: '/rangga-portrait.png',
    email: PROFILE_DATA.email,
    whatsappUrl: PROFILE_DATA.whatsappUrl,
    whatsappDisplay: PROFILE_DATA.whatsappDisplay,
    linkedinUrl: PROFILE_DATA.linkedinUrl,
    instagramUrl: PROFILE_DATA.instagramUrl,
    instagramHandle: PROFILE_DATA.instagramHandle,
    footerTitle: "Let's create something amazing together!",
    footerSubtitle:
      'Terbuka untuk proyek Desain Grafis, Pembuatan Website, Fotografi Event, Manajemen Sosial Media, maupun kesempatan magang & full-time.',
    stats: PROFILE_DATA.stats,
  },
  hardSkills: HARD_SKILLS,
  projects: PROJECTS,
  workExperience: WORK_EXPERIENCE,
  organizations: ORGANIZATIONS,
  certifications: CERTIFICATIONS,
  typography: {
    fontFamily: 'Plus Jakarta Sans',
    headingWeight: 800,
    bodyWeight: 400,
    letterSpacing: 0,
    fontSizeScale: 1,
  },
  theme: {
    accent: '#0284C7',
    accentSecondary: '#0D9488',
    accentLight: '#38BDF8',
    accentDark: '#0369A1',
    accentSoft: '#E6F9F5',
    background: '#FAFAFC',
    ink: '#060D14',
    showGrid: true,
    isDarkMode: false,
  },
  transforms: {},
  customBlocks: [],
  adminPasscode: 'rangga2026',
};

function hexToRgbString(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '2, 132, 199';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return '2, 132, 199';
  return `${r}, ${g}, ${b}`;
}

export function loadGoogleFont(fontName: string) {
  if (!fontName || fontName === 'Plus Jakarta Sans') return;
  const linkId = `gfont-${fontName.replace(/\s+/g, '-').toLowerCase()}`;
  if (!document.getElementById(linkId)) {
    const link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      fontName
    )}:wght@300;400;500;600;700;800&display=swap`;
    document.head.appendChild(link);
  }
}

export interface RegisteredLayer {
  id: string;
  label: string;
  parentId?: string;
  isGroup?: boolean;
}

interface CMSContextValue {
  state: PortfolioCMSState;
  language: Language;
  setLanguage: (lang: Language) => void;
  isAdminOpen: boolean;
  isAdminAuthenticated: boolean;
  isPreviewMode: boolean;
  selectedElementId: string | null;
  registeredLayers: RegisteredLayer[];
  canvasZoom: number;
  canvasPan: { x: number; y: number };
  isPanTool: boolean;
  canUndo: boolean;
  canRedo: boolean;
  syncStatus: BackendSyncStatus;
  blobConfigured: boolean;
  setIsAdminOpen: (open: boolean) => void;
  setIsPreviewMode: (preview: boolean) => void;
  setSelectedElementId: (id: string | null) => void;
  setCanvasZoom: React.Dispatch<React.SetStateAction<number>>;
  setCanvasPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  setIsPanTool: React.Dispatch<React.SetStateAction<boolean>>;
  resetCamera: () => void;
  registerLayer: (id: string, label: string, parentId?: string, isGroup?: boolean) => void;
  authenticateAdmin: (passcode: string) => boolean;
  logoutAdmin: () => void;
  updateState: (updater: (prev: PortfolioCMSState) => PortfolioCMSState) => void;
  updateTransform: (id: string, patch: Partial<ElementTransform>) => void;
  duplicateCustomBlock: (id: string) => void;
  addCustomBlock: (type: CustomCanvasBlock['type']) => void;
  updateCustomBlock: (id: string, patch: Partial<CustomCanvasBlock>) => void;
  deleteCustomBlock: (id: string) => void;
  undo: () => void;
  redo: () => void;
  saveToStorage: () => void;
  resetToDefault: () => void;
  exportJSON: () => void;
  importJSON: (jsonText: string) => boolean;
}

const CMSContext = createContext<CMSContextValue | null>(null);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PortfolioCMSState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortfolioCMSState>;
        return {
          ...INITIAL_CMS_STATE,
          ...parsed,
          profile: { ...INITIAL_CMS_STATE.profile, ...(parsed.profile ?? {}) },
          typography: { ...INITIAL_CMS_STATE.typography, ...(parsed.typography ?? {}) },
          theme: { ...INITIAL_CMS_STATE.theme, ...(parsed.theme ?? {}) },
          transforms: { ...INITIAL_CMS_STATE.transforms, ...(parsed.transforms ?? {}) },
        };
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CMS_STATE;
  });

  const historyRef = useRef<PortfolioCMSState[]>([]);
  const redoRef = useRef<PortfolioCMSState[]>([]);
  const [, forceHistoryRender] = useState(0);

  const [registeredLayers, setRegisteredLayers] = useState<RegisteredLayer[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('rangga_portfolio_lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return 'en';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('rangga_portfolio_lang', lang);
    } catch {
      // ignore
    }
  }, []);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('rangga_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [canvasZoom, setCanvasZoom] = useState(0.85);
  const [canvasPan, setCanvasPan] = useState({ x: 0, y: 0 });
  const [isPanTool, setIsPanTool] = useState(false);
  const [syncStatus, setSyncStatus] = useState<BackendSyncStatus>('loading');
  const [blobConfigured, setBlobConfigured] = useState(false);
  const hasHydratedRemoteRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);

  const syncToRemote = useCallback(
    async (nextState: PortfolioCMSState) => {
      if (!isAdminAuthenticated) return;
      setSyncStatus('saving');
      const result = await saveRemotePortfolio(nextState);
      if (result.ok) {
        setSyncStatus('synced');
      } else if (!result.configured) {
        setSyncStatus('local-only');
      } else {
        setSyncStatus('error');
      }
    },
    [isAdminAuthenticated]
  );

  const scheduleRemoteSync = useCallback(
    (nextState: PortfolioCMSState) => {
      if (!isAdminAuthenticated) return;
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
      saveTimerRef.current = window.setTimeout(() => {
        void syncToRemote(nextState);
      }, 650);
    },
    [isAdminAuthenticated, syncToRemote]
  );

  // Hydrate portfolio state from backend on initial load so all devices see the latest data
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const remote = await fetchRemotePortfolio();
      if (cancelled) return;

      setBlobConfigured(remote.blobConfigured);
      if (!remote.reachable || !remote.configured) {
        setSyncStatus('local-only');
        hasHydratedRemoteRef.current = true;
        return;
      }

      if (remote.data) {
        const parsed = remote.data;
        setState((prev) => {
          const merged: PortfolioCMSState = {
            ...INITIAL_CMS_STATE,
            ...parsed,
            adminPasscode: prev.adminPasscode,
            profile: { ...INITIAL_CMS_STATE.profile, ...(parsed.profile ?? {}) },
            typography: { ...INITIAL_CMS_STATE.typography, ...(parsed.typography ?? {}) },
            theme: { ...INITIAL_CMS_STATE.theme, ...(parsed.theme ?? {}) },
            transforms: { ...INITIAL_CMS_STATE.transforms, ...(parsed.transforms ?? {}) },
          };
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          } catch {
            // ignore quota
          }
          return merged;
        });
      }
      setSyncStatus('synced');
      hasHydratedRemoteRef.current = true;
    })();

    return () => {
      cancelled = true;
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const resetCamera = useCallback(() => {
    setCanvasZoom(1);
    setCanvasPan({ x: 0, y: 0 });
  }, []);

  const registerLayer = useCallback(
    (id: string, label: string, parentId?: string, isGroup?: boolean) => {
      setRegisteredLayers((prev) => {
        const existing = prev.find((l) => l.id === id);
        if (existing) {
          if (existing.parentId === parentId && existing.isGroup === isGroup) return prev;
          return prev.map((l) => (l.id === id ? { ...l, label, parentId, isGroup } : l));
        }
        return [...prev, { id, label, parentId, isGroup }];
      });
    },
    []
  );

  // Sync CSS variables & Google Fonts
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme.isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.setProperty('--accent', state.theme.accent);
    root.style.setProperty('--accent-rgb', hexToRgbString(state.theme.accent));
    root.style.setProperty('--accent-dark', state.theme.accentDark);
    root.style.setProperty('--accent-light', state.theme.accentLight);
    root.style.setProperty('--accent-secondary', state.theme.accentSecondary);
    root.style.setProperty(
      '--accent-soft',
      state.theme.isDarkMode
        ? `rgba(${hexToRgbString(state.theme.accent)}, 0.14)`
        : state.theme.accentSoft
    );
    root.style.setProperty(
      '--canvas-bg',
      state.theme.isDarkMode ? '#05050A' : '#FAFAFC'
    );
    root.style.setProperty(
      '--ink-color',
      state.theme.isDarkMode ? '#F8FAFC' : '#060D14'
    );

    const fontObj =
      AVAILABLE_FONTS.find((f) => f.name === state.typography.fontFamily) ??
      AVAILABLE_FONTS[0];
    root.style.setProperty('--font-main', fontObj.css);
    root.style.fontFamily = fontObj.css;
    root.style.fontSize = `${Math.round(16 * state.typography.fontSizeScale)}px`;
    loadGoogleFont(state.typography.fontFamily);
  }, [state.theme, state.typography]);

  const updateState = useCallback(
    (updater: (prev: PortfolioCMSState) => PortfolioCMSState) => {
      setState((prev) => {
        const next = updater(prev);
        historyRef.current = [...historyRef.current.slice(-29), prev];
        redoRef.current = [];
        forceHistoryRender((n) => n + 1);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore quota
        }
        if (hasHydratedRemoteRef.current) {
          scheduleRemoteSync(next);
        }
        return next;
      });
    },
    [scheduleRemoteSync]
  );

  const undo = useCallback(() => {
    const prev = historyRef.current.pop();
    if (!prev) return;
    setState((curr) => {
      redoRef.current.push(curr);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prev));
      } catch {
        // ignore
      }
      return prev;
    });
    forceHistoryRender((n) => n + 1);
  }, []);

  const redo = useCallback(() => {
    const next = redoRef.current.pop();
    if (!next) return;
    setState((curr) => {
      historyRef.current.push(curr);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    forceHistoryRender((n) => n + 1);
  }, []);

  const updateTransform = useCallback(
    (id: string, patch: Partial<ElementTransform>) => {
      if (patch.fontFamily) loadGoogleFont(patch.fontFamily);
      updateState((prev) => ({
        ...prev,
        transforms: {
          ...prev.transforms,
          [id]: {
            ...(prev.transforms[id] ?? DEFAULT_TRANSFORM),
            ...patch,
          },
        },
      }));
    },
    [updateState]
  );

  const addCustomBlock = useCallback(
    (type: CustomCanvasBlock['type']) => {
      const id = `custom-${Date.now()}`;
      const newBlock: CustomCanvasBlock = {
        id,
        type,
        content:
          type === 'text'
            ? 'Double-click to edit text'
            : type === 'badge'
              ? 'Custom Badge'
              : type === 'shape'
                ? ''
                : '/asterisk-17.png',
        x: Math.round(window.innerWidth * 0.35),
        y: Math.round(window.scrollY + window.innerHeight * 0.3),
        width: type === 'shape' ? 180 : 0,
        height: type === 'shape' ? 120 : 0,
        scale: 1,
        rotate: 0,
        opacity: 1,
        zIndex: 35,
        color: type === 'badge' ? '#FFFFFF' : state.theme.ink,
        bgColor:
          type === 'badge'
            ? state.theme.accent
            : type === 'shape'
              ? state.theme.accentSoft
              : 'transparent',
        borderColor: state.theme.accent,
        borderWidth: type === 'shape' ? 2 : 0,
        borderRadius: type === 'badge' ? 999 : 16,
        fontFamily: state.typography.fontFamily,
        fontSize: type === 'text' ? 28 : 13,
        fontWeight: 700,
      };
      updateState((prev) => ({
        ...prev,
        customBlocks: [...prev.customBlocks, newBlock],
      }));
      setSelectedElementId(id);
    },
    [state.theme, state.typography.fontFamily, updateState]
  );

  const updateCustomBlock = useCallback(
    (id: string, patch: Partial<CustomCanvasBlock>) => {
      if (patch.fontFamily) loadGoogleFont(patch.fontFamily);
      updateState((prev) => ({
        ...prev,
        customBlocks: prev.customBlocks.map((b) => (b.id === id ? { ...b, ...patch } : b)),
      }));
    },
    [updateState]
  );

  const duplicateCustomBlock = useCallback(
    (id: string) => {
      const src = state.customBlocks.find((b) => b.id === id);
      if (!src) return;
      const copy: CustomCanvasBlock = {
        ...src,
        id: `custom-${Date.now()}`,
        x: src.x + 24,
        y: src.y + 24,
      };
      updateState((prev) => ({
        ...prev,
        customBlocks: [...prev.customBlocks, copy],
      }));
      setSelectedElementId(copy.id);
    },
    [state.customBlocks, updateState]
  );

  const deleteCustomBlock = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        customBlocks: prev.customBlocks.filter((b) => b.id !== id),
      }));
      setSelectedElementId((prev) => (prev === id ? null : prev));
    },
    [updateState]
  );

  // Secret #admin hash & keyboard shortcuts (Ctrl+Shift+A, Arrow Nudge, Ctrl+Z/Y, Esc)
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin' || window.location.search.includes('admin=1')) {
        setIsAdminOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
        return;
      }

      if (!isAdminOpen || !isAdminAuthenticated || isPreviewMode) return;

      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isTyping) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
        return;
      }
      if (e.key === 'Escape') {
        setSelectedElementId(null);
        return;
      }

      if (selectedElementId && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        const custom = state.customBlocks.find((b) => b.id === selectedElementId);
        if (custom) {
          updateCustomBlock(custom.id, { x: custom.x + dx, y: custom.y + dy });
        } else {
          const curr = state.transforms[selectedElementId] ?? DEFAULT_TRANSFORM;
          if (!curr.locked) {
            updateTransform(selectedElementId, { x: curr.x + dx, y: curr.y + dy });
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', checkHash);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    isAdminAuthenticated,
    isAdminOpen,
    isPreviewMode,
    redo,
    selectedElementId,
    state.customBlocks,
    state.transforms,
    undo,
    updateCustomBlock,
    updateTransform,
  ]);

  const authenticateAdmin = useCallback(
    (passcode: string) => {
      if (passcode === state.adminPasscode) {
        setIsAdminAuthenticated(true);
        setSessionPasscode(passcode);
        try {
          sessionStorage.setItem('rangga_admin_auth', 'true');
        } catch {
          // ignore
        }
        return true;
      }
      return false;
    },
    [state.adminPasscode]
  );

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    setIsAdminOpen(false);
    setIsPreviewMode(false);
    setSelectedElementId(null);
    clearSessionPasscode();
    try {
      sessionStorage.removeItem('rangga_admin_auth');
    } catch {
      // ignore
    }
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  const saveToStorage = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
    void syncToRemote(state);
  }, [state, syncToRemote]);

  const resetToDefault = useCallback(() => {
    historyRef.current = [];
    redoRef.current = [];
    setState(INITIAL_CMS_STATE);
    setSelectedElementId(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    void resetRemotePortfolio(state.adminPasscode);
  }, [state.adminPasscode]);

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rangga-portfolio-cms.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importJSON = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<PortfolioCMSState>;
      setState((prev) => {
        const next = {
          ...prev,
          ...parsed,
          profile: { ...prev.profile, ...(parsed.profile ?? {}) },
          typography: { ...prev.typography, ...(parsed.typography ?? {}) },
          theme: { ...prev.theme, ...(parsed.theme ?? {}) },
          transforms: { ...prev.transforms, ...(parsed.transforms ?? {}) },
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return next;
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  return (
    <CMSContext.Provider
      value={{
        state,
        language,
        setLanguage,
        isAdminOpen,
        isAdminAuthenticated,
        isPreviewMode,
        selectedElementId,
        registeredLayers,
        canvasZoom,
        canvasPan,
        isPanTool,
        canUndo: historyRef.current.length > 0,
        canRedo: redoRef.current.length > 0,
        syncStatus,
        blobConfigured,
        setIsAdminOpen,
        setIsPreviewMode,
        setSelectedElementId,
        setCanvasZoom,
        setCanvasPan,
        setIsPanTool,
        resetCamera,
        registerLayer,
        authenticateAdmin,
        logoutAdmin,
        updateState,
        updateTransform,
        duplicateCustomBlock,
        addCustomBlock,
        updateCustomBlock,
        deleteCustomBlock,
        undo,
        redo,
        saveToStorage,
        resetToDefault,
        exportJSON,
        importJSON,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export function useCMS(): CMSContextValue {
  const ctx = useContext(CMSContext);
  if (!ctx) throw new Error('useCMS must be used inside CMSProvider');
  return ctx;
}
