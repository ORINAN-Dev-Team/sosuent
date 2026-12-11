import { useEffect, useRef } from 'react';
import { ScrollTrigger, initLenis } from './lib/motion';
import { useCommonReveals } from './hooks/useCommonReveals';
import Header from './components/Header';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Gallery from './components/Gallery';
import Campaign from './components/Campaign';
import Brands from './components/Brands';
import Join from './components/Join';

export default function App() {
  const page = useRef<HTMLDivElement>(null);

  // 부드러운 스크롤 (Lenis ↔ ScrollTrigger 동기화)
  useEffect(() => initLenis(), []);

  // 이미지·폰트 로드 후 레이아웃이 바뀌므로 트리거 위치 재계산
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  useCommonReveals(page);

  return (
    <div ref={page}>
      <Header />
      <main id="top">
        <Hero />
        <Highlights />
        <Gallery />
        <Campaign />
        <Brands />
        <Join />
      </main>
    </div>
  );
}
