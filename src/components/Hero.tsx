export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__text">
          <p className="eyebrow">Handmade · Hand-painted · Holiday-ready</p>
          <h1 className="hero__title">
            Little clay toys with <span>big winter magic</span>
          </h1>
          <p className="hero__lead">
            Every ornament, animal and tiny snowy cottage is sculpted by hand from soft clay, baked, glazed and
            wrapped with love. Find a new favourite for your tree, your shelf or someone you adore.
          </p>
          <div className="hero__actions">
            <a href="#shop" className="btn btn--primary">
              Shop the collection
            </a>
            <a href="#why" className="btn btn--ghost">
              Why clay?
            </a>
          </div>
          <ul className="hero__facts">
            <li>
              <strong>100%</strong> handmade
            </li>
            <li>
              <strong>Free</strong> shipping over $40
            </li>
            <li>
              <strong>Gift</strong> wrapping included
            </li>
          </ul>
        </div>

        <div className="hero__art">
          <div className="hero__glow" />
          <img src="/images/pink-doll.jpg" alt="Pink Russian doll with a gold bow" width={800} height={1000} className="hero__photo hero__photo--a" />
          <img src="/images/squirrel.jpg" alt="Red squirrel with an acorn" width={800} height={1000} className="hero__photo hero__photo--b" />
          <img src="/images/mushroom.jpg" alt="Fly agaric mushroom" width={800} height={1000} className="hero__photo hero__photo--c" />
          <img src="/images/hedgehog.jpg" alt="Hedgehog with a blue flower" width={800} height={1000} className="hero__photo hero__photo--d" />
        </div>
      </div>
      <svg className="hero__hills" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 C240 10 420 110 720 60 C1000 14 1200 100 1440 50 V120 H0 Z" fill="#fff8ec" />
      </svg>
    </section>
  );
}
