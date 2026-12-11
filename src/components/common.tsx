import { useEffect, type ReactNode, type RefObject } from 'react';

/** 범위 안의 video[data-src]를 화면에 들어올 때 불러와 재생, 나가면 정지 */
export function useAutoplayVideos(scope: RefObject<HTMLElement>) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (!v.src) v.src = v.dataset.src!;
            v.play().catch(() => {});
          } else v.pause();
        }),
      { rootMargin: '120px 60px' },
    );
    scope.current?.querySelectorAll<HTMLVideoElement>('video[data-src]').forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [scope]);
}

/** 줄 단위 마스크 리빌용 마크업. 애니메이션은 useCommonReveals가 붙입니다. */
export function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l) => (
        <span className="line" key={l}>
          <span>{l}</span>
        </span>
      ))}
    </>
  );
}

export function Kicker({ label, children, style }: { label: string; children?: ReactNode; style?: React.CSSProperties }) {
  return (
    <p className="kicker" style={style}>
      <b>{label}</b> {children}
    </p>
  );
}


