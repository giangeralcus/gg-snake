const markUrl = `${import.meta.env.BASE_URL}assets/gg-snake-mark.png`;

export function Brand() {
  return (
    <div className="brand" aria-label="GG Snake">
      <img className="brand__mark" src={markUrl} alt="" />
      <span className="brand__rule" aria-hidden="true" />
      <span className="brand__name">GG SNAKE</span>
    </div>
  );
}
