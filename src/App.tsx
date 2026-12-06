import { useCallback, useEffect, useMemo, useState } from 'react';
import { ACCENT_THEMES, INITIAL_DRAGGABLES, PROFILE_DATA } from './data/portfolioData';
import { AccentKey } from './types/portfolio';
import { CMSProvider, useCMS } from './context/CMSContext';
import { CanvasBackground } from './components/CanvasBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FloatingToolbar } from './components/FloatingToolbar';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { AdminAuthGate } from './components/admin/AdminAuthGate';
import { ContentAdminModal } from './components/admin/ContentAdminModal';

const THEME_PRESETS: Record<
  AccentKey,
  {
    accent: string;
    accentDark: string;
    accentLight: string;
    accentSecondary: string;
    accentSoft: string;
    asteriskFilter: string;
  }
> = {
  blue: {
    accent: '#0284C7',
    accentDark: '#0369A1',
    accentLight: '#38BDF8',
    accentSecondary: '#0D9488',
    accentSoft: '#E6F9F5',
    asteriskFilter: 'hue-rotate(0deg)',
  },
  lime: {
    accent: '#65A30D',
    accentDark: '#4D7C0F',
    accentLight: '#A3E635',
    accentSecondary: '#16A34A',
    accentSoft: '#ECFCCB',
    asteriskFilter: 'hue-rotate(-115deg) saturate(1.15)',
  },
  purple: {
    accent: '#9333EA',
    accentDark: '#7E22CE',
    accentLight: '#C084FC',
    accentSecondary: '#EC4899',
    accentSoft: '#F3E8FF',
    asteriskFilter: 'hue-rotate(65deg) saturate(1.1)',
  },
};

function PortfolioShell() {
  const { state, language, isAdminOpen, isAdminAuthenticated, updateState } = useCMS();
  const [activeThemeKey, setActiveThemeKey] = useState<AccentKey>('blue');
  const [dragResetKey, setDragResetKey] = useState(0);
  const [customPositions, setCustomPositions] = useState<
    Record<string, { x: number; y: number }>
  >({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeTheme = useMemo(
    () => ACCENT_THEMES.find((t) => t.key === activeThemeKey) ?? ACCENT_THEMES[0],
    [activeThemeKey]
  );

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--asterisk-filter',
      THEME_PRESETS[activeThemeKey].asteriskFilter
    );
  }, [activeThemeKey]);

  const handleSelectTheme = useCallback(
    (key: AccentKey) => {
      setActiveThemeKey(key);
      const preset = THEME_PRESETS[key];
      updateState((prev) => ({
        ...prev,
        theme: {
          ...prev.theme,
          accent: preset.accent,
          accentDark: preset.accentDark,
          accentLight: preset.accentLight,
          accentSecondary: preset.accentSecondary,
          accentSoft: preset.accentSoft,
        },
      }));
    },
    [updateState]
  );

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopyEmail = useCallback(async () => {
    const email = state.profile.email || PROFILE_DATA.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast(language === 'id' ? 'Email berhasil disalin!' : 'Email copied to clipboard!');
  }, [language, showToast, state.profile.email]);

  const handleShuffleDraggables = useCallback(() => {
    setDragResetKey((prev) => {
      const next = prev + 1;
      if (next % 2 === 0) {
        setCustomPositions({});
        showToast(language === 'id' ? 'Posisi elemen di-reset!' : 'Element positions reset!');
      } else {
        const shuffled: Record<string, { x: number; y: number }> = {};
        INITIAL_DRAGGABLES.forEach((item) => {
          const offsetX = Math.round((Math.random() - 0.5) * 140);
          const offsetY = Math.round((Math.random() - 0.5) * 90);
          shuffled[item.id] = {
            x: item.defaultPos.x + offsetX,
            y: item.defaultPos.y + offsetY,
          };
        });
        setCustomPositions(shuffled);
        showToast(language === 'id' ? 'Posisi elemen di-shuffle!' : 'Element positions shuffled!');
      }
      return next;
    });
  }, [language, showToast]);

  return (
    <div
      className="relative min-h-screen overflow-x-clip transition-colors duration-300"
      style={{
        backgroundColor: 'var(--canvas-bg, #FAFAFC)',
        color: 'var(--ink-color, #060D14)',
      }}
    >
      <CanvasBackground showGrid={state.theme.showGrid} />

      <Navbar />

      <main className="overflow-x-clip pt-[62px]">
        <HeroSection
          activeTheme={{ ...activeTheme, hex: state.theme.accent }}
          dragResetKey={dragResetKey}
          customPositions={customPositions}
        />
        <AboutSection onCopyEmail={handleCopyEmail} />
        <ExperienceSection dragResetKey={dragResetKey} />
      </main>

      <Footer />

      <FloatingToolbar
        activeThemeKey={activeThemeKey}
        onSelectTheme={handleSelectTheme}
        showGrid={state.theme.showGrid}
        onToggleGrid={() =>
          updateState((prev) => ({
            ...prev,
            theme: { ...prev.theme, showGrid: !prev.theme.showGrid },
          }))
        }
        onShuffleDraggables={handleShuffleDraggables}
      />

      {isAdminOpen && !isAdminAuthenticated && <AdminAuthGate />}
      {isAdminOpen && isAdminAuthenticated && <ContentAdminModal onNotify={showToast} />}

      <Toast message={toastMessage} />
    </div>
  );
}

export function App() {
  return (
    <CMSProvider>
      <PortfolioShell />
    </CMSProvider>
  );
}

export default App;
