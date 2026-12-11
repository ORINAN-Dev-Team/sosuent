const NAV = [
  ['#highlights', 'Highlights'],
  ['#creators', 'Creators'],
  ['#campaign', 'Campaign'],
  ['#brands', 'Brands'],
];

function Actions({ hidden = false }: { hidden?: boolean }) {
  const t = hidden ? -1 : undefined;
  return (
    <>
      <a className="pill pill--dark" href="#inquiry" tabIndex={t}>캠페인 문의</a>
      <a className="pill pill--light" href="#apply" tabIndex={t}>지원하기 ↗</a>
    </>
  );
}

/**
 * 로고·메뉴는 mix-blend-mode:difference로 배경에 따라 반전되고,
 * 버튼은 반전 없이 원래 색을 유지하도록 별도 레이어(.hd-ct)에 둡니다.
 * 헤더 안의 같은 버튼은 메뉴 위치를 맞추기 위한 보이지 않는 자리 표시입니다.
 */
export default function Header() {
  return (
    <>
      <header className="hd">
        <a href="#top"><img src="img/logo.png" alt="SOSU Entertainment" /></a>
        <nav>
          {NAV.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <div className="hd-ph" aria-hidden="true"><Actions hidden /></div>
      </header>
      <div className="hd-ct"><Actions /></div>
    </>
  );
}
