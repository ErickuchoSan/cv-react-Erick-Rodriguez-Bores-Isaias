import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { LAYER } from './layers';
import { THEMES, type ThemeName } from './theme';
import type { PdfTheme } from '../components/PDF/leafStyles';
import type { Lang } from '../i18n/lang';
import { translations } from '../i18n/translations';

const PdfMenu = lazy(() => import('./PdfMenu'));

const MENU_ID = 'pdf-menu';

interface Props {
  lang: Lang;
  themeName: ThemeName;
  accent: string;
}

function toPdfTheme(name: ThemeName): PdfTheme {
  const th = THEMES[name];
  return {
    bg: th.bg, bg2: th.bg2, bg3: th.bg3,
    fg: th.fg, fgMuted: th.fgMuted, fgDim: th.fgDim,
    line: th.line, lineStrong: th.lineStrong,
    mode: th.mode,
  };
}

export function DownloadV3({ lang, themeName, accent }: Props) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number; width: number } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) btnRef.current?.focus();
  };

  useLayoutEffect(() => {
    const btn = btnRef.current;
    if (!open || !btn) return;
    let raf = 0;
    const measure = () => {
      const r = btn.getBoundingClientRect();
      const width = Math.min(Math.max(r.width, 280), window.innerWidth - 24);
      const left = Math.max(12, Math.min(r.left, window.innerWidth - width - 12));
      setPos({ left, top: r.bottom + 8, width });
    };
    measure();
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; measure(); });
    };
    window.addEventListener('resize', onScroll);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (ref.current && !ref.current.contains(t) && !document.getElementById(MENU_ID)?.contains(t)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      btnRef.current?.focus();
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const prewarm = () => { import('./PdfMenu'); };

  const t = translations[lang].download;
  // Stable identity: a new object would make every open PDF regenerate on each re-render.
  const pdfTheme = useMemo(() => toPdfTheme(themeName), [themeName]);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={MENU_ID}
        onMouseEnter={prewarm}
        onFocus={prewarm}
        onTouchStart={prewarm}
        onClick={() => setOpen((v) => !v)}
        className="btn-primary"
      >
        {t.cta}
      </button>

      {open && pos && createPortal(
        <div
          id={MENU_ID}
          style={{
            position: 'fixed',
            left: pos.left, top: pos.top, minWidth: pos.width,
            zIndex: LAYER.overlay,
          }}
        >
          <Suspense fallback={null}>
            <PdfMenu
              lang={lang}
              onClose={close}
              themeName={translations[lang].modes[themeName]}
              theme={pdfTheme}
              accent={accent}
            />
          </Suspense>
        </div>,
        document.body,
      )}
    </div>
  );
}
