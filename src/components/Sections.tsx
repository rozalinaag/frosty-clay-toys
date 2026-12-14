import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/contact";
const FEATURES = [
  { icon: "🏺", title: "Sculpted by hand", text: "No moulds, no mass production. Every toy has its own tiny quirks." },
  { icon: "🎨", title: "Safe, glossy glaze", text: "Non-toxic paints and a smooth glaze that keeps colours bright for years." },
  { icon: "🎁", title: "Gift-ready", text: "Wrapped in recycled paper with a ribbon — free with every order." },
  { icon: "🚚", title: "Free shipping over $40", text: "Packed carefully in cosy boxes so your toys arrive in one piece." },
];

export function Features() {
  return (
    <section className="section section--tint" id="why">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow eyebrow--dark">Why clay</p>
          <h2 className="section__title">Warm, tactile and made to last</h2>
        </header>
        <div className="features">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature">
              <span className="feature__icon" aria-hidden="true">
                {f.icon}
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section className="story" id="story">
      <div className="container story__inner">
        <div className="story__art">
          <img src="/images/goose.jpg" alt="Flower goose clay ornament" width={800} height={1000} className="story__photo story__photo--a" />
          <img src="/images/mouse.jpg" alt="Mouse in blue overalls clay ornament" width={800} height={1000} className="story__photo story__photo--b" />
        </div>
        <div className="story__text">
          <p className="eyebrow">Our story</p>
          <h2 className="section__title section__title--light">A small workshop with a big winter heart</h2>
          <p className="story__maker">Handmade by master Rozalina Agisheva</p>
          <p>
            Every toy at Frosty Clay Toys is made by hand by master <strong>Rozalina Agisheva</strong>. Each piece is
            sculpted from soft clay, baked, painted and glazed one at a time — no moulds and no mass production, so every
            little character has its own face and its own charm.
          </p>
          <p>
            We believe the best holiday decorations are the ones you keep, pass on and remember. That is why we make
            them to last.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="brand__name brand__name--footer">❄ Frosty Clay Toys</p>
          <p className="footer__muted">Handmade clay toys for New Year and every day.</p>
        </div>
        <ul className="footer__links">
          <li>
            <a href="#shop">Shop</a>
          </li>
          <li>
            <a href="#custom">Custom orders</a>
          </li>
          <li>
            <a href="#why">Why clay</a>
          </li>
          <li>
            <a href="#story">Our story</a>
          </li>
        </ul>
        <p className="footer__muted">
          © {new Date().getFullYear()} Frosty Clay Toys. Opening soon — pre-orders welcome.
          <br />
          <a className="footer__wa" href={whatsappLink("Hi! I have a question about Frosty Clay Toys.")} target="_blank" rel="noopener noreferrer">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </p>
      </div>
    </footer>
  );
}

const CUSTOM_STEPS = [
  { n: "1", title: "Send your idea", text: "Message us on WhatsApp with a photo, a sketch or a layout of the toy you want." },
  { n: "2", title: "We agree on details", text: "We discuss the shape, colours and price together before anything is made." },
  { n: "3", title: "Rozalina creates it", text: "Your toy is sculpted, painted and glazed by hand, then gift-wrapped for you." },
];

export function CustomOrders() {
  const link = whatsappLink("Hi! I'd like to order a custom clay toy. Here is my idea:");
  return (
    <section className="custom" id="custom">
      <div className="container">
        <div className="custom__card">
          <div className="custom__text">
            <p className="eyebrow">Custom orders</p>
            <h2 className="custom__title">
              Get your <span>favourite character</span> in clay!
            </h2>
            <p className="custom__lead">
              We make toys to order in <strong>any shape you can imagine</strong> — from your layout or from a photo.
              A beloved pet, a cartoon hero, a funny friend or a family portrait: if you can picture it, we can sculpt it.
            </p>
            <ol className="steps">
              {CUSTOM_STEPS.map((s) => (
                <li key={s.n}>
                  <span className="steps__n">{s.n}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="custom__cta">
              <a className="btn btn--whatsapp" href={link} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.1L2 22l5.05-1.6A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.95-.4-4.2-1.15l-.3-.18-3 .95.98-2.92-.2-.3A8.1 8.1 0 1 1 12.04 20.1Zm4.45-6.05c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.1 3.64.57.25 1.02.4 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
                </svg>
                Order on WhatsApp: {WHATSAPP_DISPLAY}
              </a>
              <p className="custom__note">Tap the button or message us to place a custom order.</p>
            </div>
          </div>
          <div className="custom__art">
            <img src="/images/hedgehog.jpg" alt="Custom clay hedgehog" width={800} height={1000} className="custom__photo custom__photo--a" />
            <img src="/images/mouse.jpg" alt="Custom clay mouse" width={800} height={1000} className="custom__photo custom__photo--b" />
            <img src="/images/spotted-pup.jpg" alt="Custom clay pup" width={800} height={1000} className="custom__photo custom__photo--c" />
          </div>
        </div>
      </div>
    </section>
  );
}
