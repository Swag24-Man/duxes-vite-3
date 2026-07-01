import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { banners } from '../data/banners';

// Seamless infinite-loop carousel: a clone of the last slide is prepended
// and a clone of the first slide is appended, so the track can always
// animate forward/backward and snap back invisibly once the transition ends.
// No autoplay — purely manual (arrows + dots), matching the original site.
export default function BannerCarousel() {
  const total = banners.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  // index 0 = cloned last slide, 1..total = real slides, total+1 = cloned first slide
  const [index, setIndex] = useState(1);
  const [withTransition, setWithTransition] = useState(true);

  const slideCount = total + 2;

  const realIndexFromTrackIndex = (i: number) => {
    if (i === 0) return total - 1;
    if (i === slideCount - 1) return 0;
    return i - 1;
  };

  const activeDot = realIndexFromTrackIndex(index);

  const next = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setWithTransition(true);
    setIndex((i) => i + 1);
  };

  const prev = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setWithTransition(true);
    setIndex((i) => i - 1);
  };

  const goToReal = (realIdx: number) => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setWithTransition(true);
    setIndex(realIdx + 1);
  };

  const handleTransitionEnd = () => {
    if (index === slideCount - 1) {
      setWithTransition(false);
      setIndex(1);
    } else if (index === 0) {
      setWithTransition(false);
      setIndex(total);
    }
    isAnimating.current = false;
  };

  // Re-enable the transition on the next tick after a "no transition" snap.
  useEffect(() => {
    if (!withTransition) {
      const raf = requestAnimationFrame(() => setWithTransition(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [withTransition]);

  const slides = [banners[total - 1], ...banners, banners[0]];

  return (
    <section className="banner-section">
      <div className="banner-carousel" id="bannerCarousel">
        <div
          className="banner-track"
          id="bannerTrack"
          ref={trackRef}
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: withTransition
              ? 'transform 0.65s cubic-bezier(0.65, 0, 0.35, 1)'
              : 'none',
          }}
        >
          {slides.map((banner, i) => {
            const isClone = i === 0 || i === slides.length - 1;
            const content = (
              <>
                <img
                  className="recruit-img"
                  src={banner.image}
                  alt={banner.imageAlt}
                  loading={i === 1 ? 'eager' : 'lazy'}
                />
                <div className="recruit-img-glow" />
                <div className="recruit-img-cta">{banner.ctaLabel}</div>
              </>
            );

            return (
              <div
                className={`banner-slide ${banner.slideClass}`}
                key={`${banner.id}-${i}`}
                aria-hidden={isClone ? true : undefined}
              >
                {banner.external ? (
                  <a
                    className="recruit-img-link"
                    aria-label={banner.ariaLabel}
                    href={banner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <Link className="recruit-img-link" aria-label={banner.ariaLabel} to={banner.href}>
                    {content}
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        <button className="banner-arrow prev" onClick={prev} aria-label="Previous banner">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button className="banner-arrow next" onClick={next} aria-label="Next banner">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        <div className="banner-dots">
          {banners.map((b, i) => (
            <button
              key={b.id}
              className={`banner-dot${i === activeDot ? ' active' : ''}`}
              aria-label={`Go to banner ${i + 1}`}
              onClick={() => goToReal(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
