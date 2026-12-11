// 페이지에 들어가는 모든 텍스트·수치 데이터.
// 수치는 회사소개서(2026)와 미디어 키트 중 높은 값을 사용했습니다.

export interface Creator {
  name: string;
  /** public/img/{slug}.webp */
  slug: string;
  followers: string;
  bio: string;
}

/** 팔로워 많은 순 */
export const creators: Creator[] = [
  { name: '종우', slug: 'jongwoo', followers: '52.3만', bio: '하이엔드 화보부터 친근한 숏폼까지, 브랜드가 원하는 톤으로' },
  { name: '수민', slug: 'sumin', followers: '39.3만', bio: '팔로워 39.3만, 소수와 함께하는 크리에이터' },
  { name: '태양', slug: 'taeyang', followers: '21.7만', bio: '팔로워 21.7만, 소수와 함께하는 크리에이터' },
  { name: 'leelee', slug: 'leelee', followers: '16.2만', bio: '브랜드 톤에 맞춘 화보형 콘텐츠, 뷰티 GRWM·자기관리 · 인스타그램과 샤오홍슈 동시 활동' },
  { name: '민주', slug: 'minju', followers: '14.6만', bio: '14.6만이 믿고 보는 데일리룩, 스킨케어·일상까지' },
  { name: '차도현', slug: 'dohyun', followers: '12.1만', bio: '입기만 해도 룩북이 되는, 브랜드 무드를 그대로 입는 모델' },
  { name: '이지', slug: 'eezi', followers: '10.4만', bio: '물리치료사 직업 기반의 신뢰감, 바디케어·뷰티·일상' },
  { name: '동화', slug: 'donghwa', followers: '7.1만', bio: '출근룩부터 데일리 룩북까지, 보면 따라 입고 싶어지는 스타일링' },
  { name: '송지훈', slug: 'jihoon', followers: '5.5만', bio: '최고 조회수 1,117만, 밈으로 맨즈뷰티·패션을 터뜨리는 배우' },
  { name: '다민', slug: 'damin', followers: '4.7만', bio: '100만 바이럴 8번, 브랜드를 각인시키는 크리에이터' },
  { name: '아름', slug: 'areum', followers: '3.1만', bio: '예뻐지는 패션·뷰티·자기관리, 패션 브랜드를 이끄는 크리에이터' },
  { name: '은진', slug: 'eunjin', followers: '2.6만', bio: '먹고 다니는 신혼부부의 여행·카페 정보' },
  { name: '시은', slug: 'sieun', followers: '1.7만', bio: '분위기 메이크업으로 제품을 돋보이게 하는 비주얼 크리에이터' },
  { name: '원이', slug: 'wonee', followers: '1.7만', bio: '가격까지 솔직하게 알려주는 발품 뷰티·체험' },
  { name: '리아', slug: 'ria', followers: '1만', bio: '썰 풀기부터 뷰티 꿀팁까지, 걸스토크로 공감 얻는 크리에이터' },
  { name: '효주', slug: 'hyoju', followers: '1만', bio: '필름 감성으로 오늘을 기록하는 뷰티·패션 데일리' },
];

/** 미디어 키트 영상이 있는 크리에이터 (public/vid/{slug}.mp4, 포스터 .webp) */
export const mediaKits = new Set(['damin', 'leelee', 'sieun', 'minju', 'ria', 'donghwa', 'areum', 'eunjin', 'eezi']);

/**
 * 광고 사례 (자료: 03_광고 사례, 크리에이터는 협업 브랜드 로고.docx 기준)
 * public/ads/{slug}.mp4 (+ 포스터 .jpg). type이 Feed면 이미지(.jpg)만 사용
 */
export const campaigns: { slug: string; brand: string; creator: string; type: 'Reels' | 'Feed' }[] = [
  { slug: 'pantene', brand: '팬틴', creator: '다민', type: 'Reels' },
  { slug: 'topten', brand: '탑텐', creator: '송지훈', type: 'Reels' },
  { slug: 'hince', brand: '힌스', creator: '시은', type: 'Reels' },
  { slug: 'peripera', brand: '페리페라', creator: '시은', type: 'Feed' },
  { slug: 'espoir', brand: '에스쁘아', creator: '다민', type: 'Reels' },
  { slug: 'banilaco', brand: '바닐라코', creator: '송지훈', type: 'Reels' },
  { slug: 'teeheehee', brand: '티히히', creator: '이지', type: 'Reels' },
  { slug: 'clio', brand: '클리오', creator: '시은', type: 'Feed' },
];

/** 가로 스크롤 화보 갤러리. 카드를 누르면 그 크리에이터의 화보·미디어 키트·광고 영상이 열립니다. */
export const gallery: { img: string; slug: string; name: string }[] = [
  { img: 'damin2', slug: 'damin', name: '다민' }, { img: 'jongwoo3', slug: 'jongwoo', name: '종우' },
  { img: 'eunjin', slug: 'eunjin', name: '은진' }, { img: 'minju', slug: 'minju', name: '민주' },
  { img: 'ria2', slug: 'ria', name: '리아' }, { img: 'eezi2', slug: 'eezi', name: '이지' },
  { img: 'donghwa2', slug: 'donghwa', name: '동화' }, { img: 'jihoon2', slug: 'jihoon', name: '송지훈' },
  { img: 'sieun2', slug: 'sieun', name: '시은' }, { img: 'areum2', slug: 'areum', name: '아름' },
  { img: 'leelee', slug: 'leelee', name: 'leelee' }, { img: 'ryeongi', slug: 'ryeongi', name: '령이' },
];

export type Media =
  | { kind: 'photo'; src: string; label: string }
  | { kind: 'video'; src: string; poster: string; label: string; ratio: string };

/** 화보 카드 하나에 딸린 상세 정보: 화보 → 미디어 키트 → 광고 순 */
export function profileOf(g: (typeof gallery)[number]) {
  const c = creators.find((x) => x.slug === g.slug);
  const ads = campaigns.filter((a) => a.creator === g.name);
  const media: Media[] = [{ kind: 'photo', src: `img/${g.img}.webp`, label: '화보' }];
  if (mediaKits.has(g.slug))
    media.push({ kind: 'video', src: `vid/${g.slug}.mp4`, poster: `vid/${g.slug}.webp`, label: 'Media kit', ratio: '4/5' });
  ads.forEach((a) =>
    media.push(
      a.type === 'Reels'
        ? { kind: 'video', src: `ads/${a.slug}.mp4`, poster: `ads/${a.slug}.jpg`, label: `Ad · ${a.brand}`, ratio: '9/16' }
        : { kind: 'photo', src: `ads/${a.slug}.jpg`, label: `Ad · ${a.brand}` },
    ),
  );
  return { ...g, followers: c?.followers, bio: c?.bio, ads, hasKit: mediaKits.has(g.slug), media };
}
export type Profile = ReturnType<typeof profileOf>;

/**
 * 협업 브랜드 (자료: 03_광고 사례/협업 브랜드 로고.docx)
 * 로고는 public/brands/ 에 있는 배경 투명 · 검정 단색 PNG입니다.
 * label: true 는 심볼만 있는 로고라 옆에 브랜드 이름을 같이 보여줍니다.
 * 로고 파일을 불러오지 못하면 브랜드 이름 텍스트로 대체됩니다.
 */
export interface Brand {
  name: string;
  logo?: string;
  label?: boolean;
}

export const brandRows: Brand[][] = [
  [
    { name: 'OLIVE YOUNG', logo: 'oliveyoung.png', label: true },
    { name: 'Anua', logo: 'anua.png' },
    { name: 'LG전자', logo: 'lg.png', label: true },
    { name: 'Dior', logo: 'dior.png' },
    { name: 'VDL', logo: 'vdl.png' },
    { name: 'PANTENE', logo: 'pantene.png', label: true },
    { name: 'TOPTEN', logo: 'topten.png' },
  ],
  [
    { name: 'Abib', logo: 'abib.png' },
    { name: 'NATIONAL GEOGRAPHIC', logo: 'natgeo.png', label: true },
    { name: 'medicube', logo: 'medicube.png' },
    { name: 'Dr.G', logo: 'drg.png' },
    { name: 'MAMONDE', logo: 'mamonde.png', label: true },
    { name: 'FORMENT', logo: 'forment.png' },
    { name: 'banila co', logo: 'banilaco.png' },
  ],
  [
    { name: 'espoir', logo: 'espoir.png' },
    { name: 'hince', logo: 'hince.png' },
    { name: '동국제약', logo: 'dongkook.png', label: true },
    { name: 'teeheehee', logo: 'teeheehee.png' },
    { name: 'peripera', logo: 'peripera.png' },
    { name: 'CLIO', logo: 'clio.png' },
  ],
];

export const contact = {
  email: 'business@sosuent.com',
  instagram: 'https://www.instagram.com/sosu_ent/',
  instagramHandle: '@sosu_ent',
  ceo: '박정연',
  address: '서울특별시 강남구 논현동 10-5',
};
