import React, { useRef, useState } from 'react';
import { useTranslation } from '../i18n/TranslationProvider';

export type Slide = { desktop: string; alt?: string } & (
  | { kind?: 'ui'; mobile?: string }
  | { kind: 'backend' | 'tree' | 'diagram'; mobile?: never }
);

const base = '/projects/accounting/';
const rentalViews = ['dashboard', 'reservations', 'analytics', 'expenses', 'wallet-ar'];
export const galleries: Record<string, Slide[]> = {
  'airbnb-management': rentalViews.map(view => ({
    desktop: `/projects/airbnb/desktop/${view}.webp`,
    mobile: `/projects/airbnb/mobile/${view}.webp`,
  })),
  'accounting-solutions': [
    { desktop: base + 'home.webp', mobile: base + 'home-m.webp' },
    { desktop: base + 'salary.webp', mobile: base + 'salary-m.webp' },
    { desktop: base + 'services.webp', mobile: base + 'service-m.webp' },
    { desktop: base + 'article.webp', mobile: base + 'consult-m.webp' },
    { desktop: base + 'tree.webp', kind: 'tree' },
  ],
};

type Device = 'desktop' | 'mobile';

function Screen({ device, src, alt, open }: {
  device: Device; src: string; alt: string; open: () => void;
}) {
  const { t } = useTranslation();
  const [previous, setPrevious] = useState<string>();
  return (
    <button type="button" className={`device-screen ${device}`} onClick={open}
      aria-label={`${t('projects.gallery.expand')} ${alt} (${t('projects.gallery.' + device)})`}>
      {previous && previous !== src && <img src={previous} alt="" />}
      <img key={src} src={src} alt={alt} loading="lazy" decoding="async" draggable={false}
        onLoad={e => e.currentTarget.classList.add('ready')}
        onAnimationEnd={() => setPrevious(src)} />
    </button>
  );
}

export default function DeviceGallery({ slides, title, screens }: { slides: Slide[]; title: string; screens?: string[][] }) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState<Device>();
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<React.Touch>();
  const slide = slides[index];
  const alt = screens?.[index]?.[0] || slide.alt || title;
  const mobileAlt = screens?.[index]?.[1] || alt;
  const move = (step: number) => setIndex(i => (i + step + slides.length) % slides.length);
  const open = (device: Device) => {
    setEnlarged(device);
    dialog.current?.showModal();
  };

  return (
    <div className="device-gallery" role="group" aria-label={title} dir="ltr">
      <div className="devices"
        onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : undefined; }}
        onTouchEnd={e => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current.clientX;
          const dy = e.changedTouches[0].clientY - start.current.clientY;
          start.current = undefined;
          if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}>
        <div className="laptop">
          <Screen device="desktop" src={slide.desktop} alt={alt} open={() => open('desktop')} />
        </div>
        {slide.mobile && <div className="phone">
          <Screen device="mobile" src={slide.mobile} alt={mobileAlt} open={() => open('mobile')} />
        </div>}
      </div>
      {slides.length > 1 && <div className="gallery-controls">
        <button type="button" aria-label={t('projects.gallery.previous')} onClick={() => move(-1)}>&larr;</button>
        <span aria-live="polite" aria-atomic="true">{index + 1} / {slides.length}</span>
        <button type="button" aria-label={t('projects.gallery.next')} onClick={() => move(1)}>&rarr;</button>
      </div>}
      <dialog ref={dialog} aria-label={enlarged === 'mobile' ? mobileAlt : alt} onClose={() => setEnlarged(undefined)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <button type="button" onClick={() => dialog.current?.close()} aria-label={t('projects.gallery.close')}>&times;</button>
        {enlarged && <img src={slide[enlarged]} alt={enlarged === 'mobile' ? mobileAlt : alt} />}
      </dialog>
    </div>
  );
}
