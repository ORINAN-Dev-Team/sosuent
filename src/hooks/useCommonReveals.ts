import type { RefObject } from 'react';
import { gsap, useGSAP, reduceMotion, EASE } from '../lib/motion';

/**
 * 페이지 전체에 공통으로 쓰는 등장 애니메이션.
 * - .reveal 의 자식들: 아래에서 페이드업 (stagger)
 * - h2 > .line > span: 줄 단위 마스크 리빌
 * - .kicker: 짧은 페이드업
 */
export function useCommonReveals(scope: RefObject<HTMLElement>) {
  useGSAP(
    () => {
      if (reduceMotion) return;
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) =>
        // 텍스트만 있는 요소(자식 없음)는 요소 자체를 애니메이션
        gsap.from(el.children.length ? el.children : el, {
          opacity: 0, y: 30, duration: 1, stagger: 0.1, ease: EASE,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }),
      );
      gsap.utils.toArray<HTMLElement>('h2').forEach((h) => {
        // 히어로 오버레이·JOIN 타이틀은 각 컴포넌트가 직접 제어 (중복 트윈 방지)
        if (h.closest('.h-over') || h.closest('.join')) return;
        const spans = h.querySelectorAll(':scope > .line > span');
        if (!spans.length) return;
        gsap.from(spans, {
          yPercent: 110, duration: 1.2, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: h, start: 'top 88%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('.kicker').forEach((k) => {
        if (k.closest('.reveal')) return;
        gsap.from(k, { opacity: 0, y: 16, duration: 0.8, ease: EASE, scrollTrigger: { trigger: k, start: 'top 90%', once: true } });
      });
    },
    { scope },
  );
}
