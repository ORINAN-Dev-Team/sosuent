import { useRef } from 'react';
import { gsap, useGSAP, reduceMotion } from '../lib/motion';
import { Kicker, Lines } from './common';

/** 광고 성과: 배경의 큰 글자가 스크롤에 따라 옆으로 흐름 */
export default function Highlights() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduceMotion) return;
      gsap.fromTo('.ghost', { xPercent: 6 }, { xPercent: -18, ease: 'none', scrollTrigger: { trigger: '.ghost', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    },
    { scope: root },
  );

  return (
    <section className="band hl" id="highlights" ref={root}>
      <div className="wrap">
        <p className="ghost" aria-hidden="true">HIGHLIGHTS</p>
        <Kicker label="Creator highlights" />
        <h2><Lines lines={['광고가 끊기지 않게,', '매달 안정적으로']} /></h2>
      </div>
    </section>
  );
}
