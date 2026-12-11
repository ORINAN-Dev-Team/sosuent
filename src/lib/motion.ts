import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

/** 모션을 줄이도록 설정한 사용자에게는 애니메이션을 끕니다. */
export const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const EASE = 'power3.out';

/** Lenis 인스턴스 (부드러운 스크롤). 마퀴가 스크롤 속도를 읽고, 프리로더가 스크롤을 잠급니다. */
let lenis: Lenis | null = null;
export const getLenis = () => lenis;

export function initLenis(): () => void {
  if (reduceMotion) return () => {};
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true });
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  lenis.on('scroll', ScrollTrigger.update);
  return () => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}
