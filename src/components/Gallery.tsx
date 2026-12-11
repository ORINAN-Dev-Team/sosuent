import { useRef, useState } from 'react';
import { gsap, useGSAP, reduceMotion } from '../lib/motion';
import { gallery, profileOf } from '../data/content';
import CreatorDetail from './CreatorDetail';
import { Kicker } from './common';

const profiles = gallery.map(profileOf);

/**
 * 세로 스크롤 → 가로로 흐르는 화보 갤러리 (sticky + containerAnimation 패럴랙스).
 * 카드를 누르면 그 크리에이터의 화보·미디어 키트·광고 영상 상세가 열립니다.
 */
export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useGSAP(
    () => {
      if (reduceMotion) return;
      const track = root.current!.querySelector<HTMLElement>('.gal-track')!;
      const move = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>('.gi img').forEach((img) =>
        gsap.fromTo(img, { xPercent: -12 }, {
          xPercent: 0, ease: 'none',
          scrollTrigger: { trigger: img.parentElement, containerAnimation: move, start: 'left right', end: 'right left', scrub: true },
        }),
      );
    },
    { scope: root },
  );

  return (
    <section className="gal" id="creators" ref={root}>
      <div className="gal-stage">
        <div className="gal-head">
          <Kicker label="Content mood" style={{ color: '#9a9994' }}>크리에이터 화보 · 미디어 키트</Kicker>
          <h2>콘텐츠는 크리에이터가,<br />나머지는 소수가</h2>
          <p className="lead gal-lead">화보를 누르면 미디어 키트와 광고 영상을 볼 수 있어요.</p>
        </div>
        <div className="gal-track">
          {profiles.map((p, i) => (
            <button className="gi" key={p.slug} onClick={() => setOpen(i)} aria-label={`${p.name} 화보·미디어 키트·광고 보기`}>
              <img loading="lazy" src={`img/${p.img}.webp`} alt="" />
              <span className="gi-name">{p.name}</span>
              <span className="gi-tags">
                {p.hasKit && <em>Media kit</em>}
                {p.ads.length > 0 && <em>Ad {p.ads.length}</em>}
              </span>
              <span className="gi-view" aria-hidden="true">View ↗</span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && <CreatorDetail list={profiles} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
