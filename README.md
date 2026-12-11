# SOSU Entertainment 홈페이지 (React + TypeScript)

plander.io 스타일의 스크롤 애니메이션을 적용한 소수 엔터테인먼트 회사소개 사이트입니다.

- **React 18 + TypeScript + Vite**
- **GSAP 3 + ScrollTrigger**: 스크롤 애니메이션 (`@gsap/react`의 `useGSAP`으로 컴포넌트별 정리/해제)
- **Lenis**: 부드러운 관성 스크롤

## 실행

```bash
npm install
npm run dev       # 개발 서버 (http://localhost:5173)
npm run build     # 타입체크 + 프로덕션 빌드 → dist/
npm run preview   # 빌드 결과 미리보기
```

`dist/` 폴더를 그대로 정적 호스팅(Vercel, Netlify, S3 등)에 올리면 됩니다. `vite.config.ts`의 `base: './'` 설정으로 하위 경로에 올려도 동작합니다.

## 구조

```
src/
  data/content.ts         ← 크리에이터·수치·문구 등 모든 데이터 (수정은 여기서)
  lib/motion.ts           ← GSAP/ScrollTrigger 등록, Lenis 초기화, reduceMotion
  hooks/useCommonReveals  ← 공통 등장 효과 (.reveal 페이드업, h2 줄 리빌, .kicker)
  components/
    common.tsx            ← Lines(줄 리빌 마크업), Kicker, Count(숫자 카운터)
    Preloader.tsx         ← 000→100 카운터 후 위로 걷힘 → 히어로 인트로 시작
    Header.tsx
    Hero.tsx              ← 흑백 콜라주 → 타일 자리 박스가 풀스크린 컬러 화보로 확장 (sticky + scrub)
    Concerns.tsx          ← 단어 단위로 밝아지는 문장 (scrub)
    About.tsx             ← 기울어진 카드가 펴지며 등장, 태그 팝
    CreatorFan.tsx        ← 16장 카드 묶음 → 아치형 펼침 (PC 8×2, 모바일 4×4)
    CreatorGrid.tsx       ← 흑백→호버 컬러, 이미지 패럴랙스
    ContentVideos.tsx     ← 미디어 키트 영상 3열 패럴랙스, 화면 안에서만 재생
    Highlights.tsx        ← 숫자 카운터, 배경 큰 글자 가로 흐름
    Service.tsx           ← 소속 전후 막대 차트, 진행 단계 선 그리기 + 단계 점등
    OneWindow.tsx         ← 연락 5갈래가 SOSU로 모이는 SVG 선 그리기
    Gallery.tsx           ← 세로 스크롤 → 가로 갤러리 (containerAnimation 패럴랙스)
    Brands.tsx            ← 3줄 무한 마퀴 (반대 방향·다른 속도·스크롤 속도에 가속)
    Contract.tsx          ← 계약 체크 카드 + 상단 선 그리기
    Join.tsx              ← 글자 단위 리빌 CTA + 푸터
  styles/global.css       ← 전체 스타일 (브랜드 컬러: --pink #e0186c)
public/
  img/  vid/              ← 웹용으로 최적화한 사진(WebP)·영상(MP4, 12초·무음)
```

## 자주 하는 수정

- **크리에이터 추가/수정**: `src/data/content.ts`의 `creators`에 한 줄 추가하고 `public/img/{slug}.webp` 사진(3:4)을 넣으면 카드 펼침·그리드에 자동 반영됩니다. 합산 팔로워는 `totalFollowers`.
- **영상 추가**: `public/vid/{slug}.mp4`와 포스터 `{slug}.webp`를 넣고 `contentVideos`에 추가.
- **브랜드 목록**: `brandRows` (3줄).
- **애니메이션 끄기**: OS에서 "동작 줄이기"를 켠 사용자에게는 자동으로 꺼집니다 (`reduceMotion`).

## 남은 작업

- 수민·태양 소개 문구는 자료가 없어 임시 문구입니다.
- 차도현 프로필은 미디어 키트에서 잘라낸 저해상도 이미지라 원본 교체가 필요합니다.
- 지원폼 링크가 생기면 `Join.tsx`의 버튼에 연결하세요.
