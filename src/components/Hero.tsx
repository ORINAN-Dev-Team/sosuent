import { useRef } from 'react';
import { gsap, useGSAP, reduceMotion } from '../lib/motion';
import { Lines } from './common';

/**
 * 히어로: 처음부터 화면 전체를 채운 컬러 화보.
 * 로드 시 사진이 살짝 줌아웃되며 제목이 올라오고, 스크롤하면 사진이 천천히 밀려 올라갑니다.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduceMotion) return;
      const fadeIns = [
        root.current!.querySelector('.h-title p'),
        root.current!.querySelector('.scroll-cue'),
        document.querySelector('.hd'),
        document.querySelector('.hd-ct'),
      ].filter((el): el is Element => el !== null);

      gsap
        .timeline()
        .from('.h-full img', { scale: 1.15, duration: 2.2, ease: 'expo.out' })
        .from('.h-title .line > span', { yPercent: 110, duration: 1.3, stagger: 0.12, ease: 'expo.out' }, 0.2)
        .from(fadeIns, { opacity: 0, duration: 0.8 }, 0.7);

      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        .to('.h-full img', { yPercent: 12, ease: 'none' }, 0)
        .to('.h-title', { y: -60, opacity: 0, ease: 'none' }, 0);
    },
    { scope: root },
  );

  return (
    <section className="hero" ref={root}>
      <div className="stage">
        <div className="h-full">
          <picture>
            <source media="(max-width:760px)" srcSet="img/jw-hero-m.webp" />
            <img src="img/jw-hero.webp" alt="최종우 화보" />
          </picture>
        </div>
        <div className="h-title">
          <h1><Lines lines={['사람을', '브랜드로']} /></h1>
        </div>
        <span className="scroll-cue">SCROLL ↓</span>
      </div>
    </section>
  );
}
