import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, getLenis, reduceMotion } from '../lib/motion';
import type { Profile } from '../data/content';

interface Props {
  list: Profile[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * 화보 카드를 누르면 열리는 크리에이터 상세 (plander.io 프로젝트 상세 구성 참고).
 * 왼쪽: 화보 → 미디어 키트 → 광고 영상이 가로로 이어지는 스트립 (휠로 옆으로 넘김)
 * 오른쪽: 번호 / 이름 / 태그 / 소개 / 정보 표, 이전·다음
 */
export default function CreatorDetail({ list, index, onIndex, onClose }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [progress, setProgress] = useState(0);
  const p = list[index];
  const go = (d: number) => onIndex((index + d + list.length) % list.length);

  // 열려 있는 동안 페이지 스크롤 잠금, 닫으면 원래 카드로 포커스 복귀
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    getLenis()?.stop();
    document.documentElement.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = '';
      prev?.focus({ preventScroll: true });
    };
  }, []);

  // 키보드: Esc 닫기, ←/→ 이전·다음 크리에이터, Tab은 상세 안에서만
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        const f = root.current!.querySelectorAll<HTMLElement>('button, a[href]');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  // 스트립: 세로 휠을 가로 이동으로, 진행 막대 갱신, 보이는 영상만 재생
  useEffect(() => {
    const s = strip.current!;
    s.scrollLeft = 0;
    setProgress(0);
    const wheel = (e: WheelEvent) => {
      if (s.scrollWidth <= s.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      s.scrollLeft += e.deltaY;
    };
    const scroll = () => setProgress(s.scrollLeft / Math.max(1, s.scrollWidth - s.clientWidth));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (!v.src) v.src = v.dataset.src!;
            v.play().catch(() => {});
          } else v.pause();
        }),
      { root: s, threshold: 0.35 },
    );
    s.querySelectorAll<HTMLVideoElement>('video[data-src]').forEach((v) => io.observe(v));
    s.addEventListener('wheel', wheel, { passive: false });
    s.addEventListener('scroll', scroll, { passive: true });
    return () => {
      io.disconnect();
      s.removeEventListener('wheel', wheel);
      s.removeEventListener('scroll', scroll);
    };
  }, [index]);

  // 열릴 때: 배경이 올라오고 내용이 순서대로 등장. 크리에이터를 넘길 때: 내용만 다시 등장
  const opened = useRef(false);
  useGSAP(
    () => {
      if (reduceMotion) return;
      const tl = gsap.timeline();
      if (!opened.current) {
        tl.from(root.current, { yPercent: 6, opacity: 0, duration: 0.6, ease: 'expo.out' });
        opened.current = true;
      }
      tl.from('.cd-m', { x: 80, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out' }, 0.05)
        .from('.cd-name > span', { yPercent: 110, duration: 1, ease: 'expo.out' }, 0.1)
        .from('.cd-fade', { y: 18, opacity: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out' }, 0.2);
    },
    { scope: root, dependencies: [index] },
  );

  const toInquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
    requestAnimationFrame(() => {
      const l = getLenis();
      if (l) l.scrollTo('#inquiry');
      else document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' });
    });
  };
  const jump = (i: number) => strip.current!.querySelectorAll('.cd-m')[i]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  const kitAt = p.media.findIndex((m) => m.label === 'Media kit');
  const tags = ['Creator', p.hasKit && 'Media kit', p.ads.length > 0 && 'Campaign'].filter(Boolean).join(' · ');

  return (
    <div className="cd" ref={root} role="dialog" aria-modal="true" aria-label={`${p.name} 상세`} data-lenis-prevent>
      <div className="cd-top">
        <span className="cd-brand">SOSU · CREATORS</span>
        <div className="cd-nav">
          <button className="pill cd-btn" onClick={() => go(-1)} aria-label="이전 크리에이터">←</button>
          <button className="pill cd-btn" onClick={() => go(1)} aria-label="다음 크리에이터">→</button>
          <button className="pill cd-btn cd-close" ref={closeBtn} onClick={onClose}>CLOSE <span aria-hidden="true">✕</span></button>
        </div>
      </div>

      <div className="cd-body">
        <div className="cd-left">
          <div className="cd-strip" ref={strip} key={p.slug}>
            {p.media.map((m, i) => (
              <figure className={`cd-m cd-m--${m.kind}`} key={m.src} style={m.kind === 'video' ? { aspectRatio: m.ratio } : undefined}>
                {m.kind === 'video' ? (
                  <video muted loop playsInline preload="none" poster={m.poster} data-src={m.src} aria-label={`${p.name} ${m.label}`} />
                ) : (
                  <img src={m.src} alt={`${p.name} ${m.label}`} loading={i ? 'lazy' : undefined} />
                )}
                <figcaption>{m.label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="cd-scroll" aria-hidden="true">
            <span>SCROLL</span>
            <i><b style={{ transform: `scaleX(${p.media.length > 1 ? progress : 1})` }} /></i>
            <span>→</span>
          </div>
        </div>

        <aside className="cd-info">
          <p className="cd-count cd-fade">{pad(index + 1)} / {pad(list.length)}</p>
          <h3 className="cd-name"><span>{p.name}</span></h3>
          <p className="cd-tags cd-fade">{tags}</p>

          <div className="cd-desc cd-fade">
            <p>{p.bio ?? '소수와 함께하는 크리에이터입니다.'}</p>
            {p.ads.length > 0 && (
              <p>{p.ads.map((a) => a.brand).join(', ')} 캠페인을 소수와 함께 만들었습니다. 실제 광고 콘텐츠도 함께 확인해 보세요.</p>
            )}
          </div>

          <dl className="cd-meta cd-fade">
            {p.followers && (<><dt>Followers</dt><dd>{p.followers}</dd></>)}
            <dt>Media kit</dt>
            <dd>{p.hasKit ? <button className="cd-link" onClick={() => jump(kitAt)}>영상 보기</button> : '문의 시 제공'}</dd>
            {p.ads.length > 0 && (
              <>
                <dt>Campaign</dt>
                <dd className="cd-chips">
                  {p.ads.map((a) => (
                    <button className="cd-link" key={a.slug} onClick={() => jump(p.media.findIndex((m) => m.label === `Ad · ${a.brand}`))}>{a.brand}</button>
                  ))}
                </dd>
              </>
            )}
            <dt>By</dt><dd>SOSU · SEOUL</dd>
          </dl>

          <a className="pill pill--pink cd-cta cd-fade" href="#inquiry" onClick={toInquiry}>이 크리에이터로 캠페인 문의 ↗</a>
        </aside>
      </div>
    </div>
  );
}
