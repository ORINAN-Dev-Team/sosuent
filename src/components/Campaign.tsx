import { useRef } from 'react';
import { gsap, useGSAP, reduceMotion, EASE } from '../lib/motion';
import { campaigns } from '../data/content';
import { Kicker, useAutoplayVideos } from './common';

/**
 * 광고 사례: 릴스·피드 카드가 한 줄로 계속 흐르는 마퀴 (마우스를 올리면 멈춤).
 * 카드 아래에 브랜드 · 크리에이터. 화면에 들어온 영상만 재생.
 */
export default function Campaign() {
  const root = useRef<HTMLElement>(null);
  useAutoplayVideos(root);

  useGSAP(
    () => {
      if (reduceMotion) return;
      gsap.from('.case', { opacity: 0, x: 120, duration: 1.1, stagger: 0.06, ease: EASE, scrollTrigger: { trigger: '.cmq', start: 'top 88%', once: true } });
    },
    { scope: root },
  );

  return (
    <section className="band dark camp" id="campaign" ref={root}>
      <div className="wrap">
        <div className="c-head reveal" style={{ marginBottom: 0 }}>
          <div>
            <Kicker label="Campaign">광고 사례</Kicker>
            <h2>소수가 만든<br />광고를 소개합니다</h2>
          </div>
        </div>
      </div>
      <div className="cmq" aria-label="광고 사례">
        <div className="cmq-t">
          {[0, 1].flatMap((c) =>
            campaigns.map((a) => (
              <figure className="case" key={`${c}-${a.slug}`} aria-hidden={c > 0 || undefined}>
                <div className="m">
                  {a.type === 'Reels' ? (
                    <video muted loop playsInline preload="none" poster={`ads/${a.slug}.jpg`} data-src={`ads/${a.slug}.mp4`} aria-label={`${a.brand} 광고 · ${a.creator}`} />
                  ) : (
                    <img loading="lazy" src={`ads/${a.slug}.jpg`} alt={`${a.brand} 광고 · ${a.creator}`} />
                  )}
                  <span className="tag">{a.type}</span>
                </div>
                <figcaption className="cap"><b>{a.brand}</b><span>{a.creator}</span></figcaption>
              </figure>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
