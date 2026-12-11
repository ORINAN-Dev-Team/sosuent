import { useRef } from 'react';
import { gsap, useGSAP, getLenis, reduceMotion } from '../lib/motion';
import { brandRows, type Brand } from '../data/content';
import { Kicker } from './common';

const COPIES = 4; // 끊김 없는 루프를 위해 같은 줄을 4번 반복
const SPEED = [1, 0.78, 1.18]; // 줄마다 다른 속도

/** 로고(심볼형은 로고 + 이름), 로고가 없거나 불러오지 못하면 브랜드 이름 텍스트 */
function BrandMark({ b }: { b: Brand }) {
  if (!b.logo) return <span className="mq-n">{b.name}</span>;
  return (
    <span className={b.label ? 'mq-n mq-logo mq-sym' : 'mq-n mq-logo'}>
      <img
        src={`brands/${b.logo}`}
        alt={b.label ? '' : b.name}
        onError={(e) => {
          const wrap = e.currentTarget.parentElement!;
          wrap.className = 'mq-n';
          wrap.textContent = b.name;
        }}
      />
      {b.label && <b>{b.name}</b>}
    </span>
  );
}

/** 브랜드 무한 마퀴: 줄마다 반대 방향·다른 속도, 스크롤이 빠를수록 가속 */
export default function Brands() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduceMotion) return;
      const tracks = gsap.utils.toArray<HTMLElement>('.mq-t').map((el, i) => ({ el, x: 0, dir: i % 2 ? -1 : 1, k: SPEED[i] }));
      let boost = 0;
      const tick = (_t: number, dt: number) => {
        const v = getLenis()?.velocity ?? 0;
        boost += (Math.min(Math.abs(v), 40) - boost) * 0.08;
        tracks.forEach((m) => {
          const w = m.el.scrollWidth / COPIES;
          m.x -= m.dir * m.k * (0.06 + boost * 0.012) * dt;
          if (m.x <= -w) m.x += w;
          if (m.x > 0) m.x -= w;
          m.el.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0)`;
        });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: root },
  );

  return (
    <section className="band" id="brands" style={{ paddingInline: 0 }} ref={root}>
      <div className="wrap reveal" style={{ padding: '0 max(5vw,18px) 48px' }}>
        <Kicker label="Brand collaborations">협업 브랜드</Kicker>
        <h2>함께한 브랜드</h2>
      </div>
      <div aria-label={`협업 브랜드: ${brandRows.flat().map((b) => b.name).join(', ')}`}>
        {brandRows.map((row, ri) => (
          <div className="mq" key={ri} aria-hidden="true">
            <div className="mq-t">
              {Array.from({ length: COPIES }).flatMap((_, c) => row.map((b) => <BrandMark b={b} key={`${c}-${b.name}`} />))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
