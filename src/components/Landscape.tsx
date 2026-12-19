export function Landscape() {
  return (
    <div className="landscape" aria-hidden="true">
      <div className="landscape__sun" />
      <div className="cloud cloud--a" />
      <div className="cloud cloud--b" />
      <div className="cloud cloud--c" />
      <div className="star star--1" />
      <div className="star star--2" />
      <div className="star star--3" />
      <div className="coin coin--1" />
      <div className="coin coin--2" />
      <svg className="landscape__hills" viewBox="0 0 1440 280" preserveAspectRatio="none">
        <path d="M0 160 C 180 80, 320 210, 520 140 C 740 60, 900 200, 1120 130 C 1280 80, 1380 150, 1440 120 L 1440 280 L 0 280 Z" fill="#5cb85c" />
        <path d="M0 200 C 220 140, 400 240, 640 180 C 860 130, 1040 230, 1440 170 L 1440 280 L 0 280 Z" fill="#3f9a4a" />
      </svg>
      <div className="tree tree--left">
        <span className="tree__top" />
        <span className="tree__mid" />
        <span className="tree__base" />
        <span className="tree__trunk" />
      </div>
      <div className="tree tree--right">
        <span className="tree__top" />
        <span className="tree__mid" />
        <span className="tree__base" />
        <span className="tree__trunk" />
      </div>
      <div className="gift gift--left" />
      <div className="gift gift--right" />
    </div>
  );
}
