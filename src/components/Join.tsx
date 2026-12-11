import { useRef } from 'react';
import { gsap, useGSAP, reduceMotion, EASE } from '../lib/motion';
import { contact } from '../data/content';

const PANELS = [
  {
    id: 'campaign',
    anchor: 'inquiry',
    label: 'For brands',
    title: '캠페인 문의',
    desc: '브랜드에 맞는 크리에이터를 제안해드려요.',
    cta: '캠페인 문의하기',
    subject: '[캠페인 문의]',
    img: 'jongwoo-campaign',
  },
  {
    id: 'apply',
    anchor: 'apply',
    label: 'For creators',
    title: '크리에이터 지원',
    desc: '계정과 대표 콘텐츠를 보내주세요.',
    cta: '지원하기',
    subject: '[크리에이터 지원]',
    img: 'damin2',
  },
];

/** 문의 CTA 두 칸 (캠페인 문의 / 크리에이터 지원): 흑백 화보 배경이 호버 시 컬러로, 타이틀이 글자 단위로 올라옴 + 푸터의 큰 SOSU가 옆으로 흐름 */
export default function Join() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduceMotion) return;
      gsap.from('.jp', { opacity: 0, y: 60, duration: 1.1, stagger: 0.12, ease: EASE, scrollTrigger: { trigger: '.join-g', start: 'top 85%', once: true } });
      gsap.from('.join h2 .ch', {
        yPercent: 60, scaleY: 1.4, opacity: 0, duration: 1, stagger: 0.035, delay: 0.2, ease: 'expo.out', transformOrigin: '50% 100%',
        scrollTrigger: { trigger: '.join-g', start: 'top 85%', once: true },
      });
      gsap.fromTo('.ft-big span', { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <section className="band join" id="join">
        <div className="wrap join-g">
          {PANELS.map((p) => (
            <div className={`jp jp--${p.id}`} id={p.anchor} key={p.id}>
              <img className="jp-img" src={`img/${p.img}.webp`} alt="" loading="lazy" />
              <p className="jp-k">{p.label}</p>
              <h2>
                <span className="line">
                  {p.title.split(' ').map((word, wi) => (
                    <span className="jw" key={wi}>
                      {wi > 0 && ' '}
                      {[...word].map((ch, i) => <span className="ch" key={i}>{ch}</span>)}
                    </span>
                  ))}
                </span>
              </h2>
              <p className="jp-d">{p.desc}</p>
              <a className="pill jp-cta" href={`mailto:${contact.email}?subject=${encodeURIComponent(p.subject)}`}>{p.cta} ↗</a>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <div className="ft">
          <div>
            <b>소수 엔터테인먼트</b>
            <span className="ft-info">대표 {contact.ceo} · {contact.address}</span>
          </div>
          <div>{contact.email} · Instagram <a href={contact.instagram}>{contact.instagramHandle}</a></div>
          <div>© 2026 SOSU Entertainment</div>
        </div>
        <div className="ft-big" aria-hidden="true"><span>SOSU SOSU SOSU SOSU</span></div>
      </footer>
    </div>
  );
}
