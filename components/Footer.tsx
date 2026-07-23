import Image from "next/image";

const footerLinks = [
  { label: "AxivonLogistics.com", href: "/" },
  { label: "Partner Portal", href: "mailto:jamsdavid332@gmail.com" },
  { label: "Support & Services", href: "mailto:jamsdavid332@gmail.com" },
  { label: "Careers", href: "mailto:jamsdavid332@gmail.com" },
];

const socialIcons = [
  {
    href: "https://www.facebook.com/",
    label: "Facebook",
    src: "https://images2.cmp.optimizely.com/assets/facebook-icon.png/Zz04M2JiYTgxYzQzNDMxMWYxOWIyNzE2MDIwYmM1NjJkMQ==",
  },
  {
    href: "https://www.youtube.com/",
    label: "YouTube",
    src: "https://images1.cmp.optimizely.com/assets/youtube-icon.png/Zz04M2UzYzkxZTQzNDMxMWYxYjJkYjk2ZDI4OWQ0Zjk0NA==",
  },
  {
    href: "https://www.linkedin.com/",
    label: "LinkedIn",
    src: "https://images2.cmp.optimizely.com/assets/linkedin-icon.png/Zz04M2M2N2M2MDQzNDMxMWYxYjJjY2MyZjRlODk2MmYxOQ==",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" data-module="footer">
      <div className="footer__inner">
        {/* Top: Logo + Links */}
        <div className="footer__top">
          <a href="/" className="footer__logo" aria-label="Axivon Logistics LLC – Home">
            <Image
              src="/logo.png"
              alt="Axivon Logistics LLC"
              width={120}
              height={64}
              style={{ objectFit: "contain", height: "64px", width: "auto" }}
            />
          </a>

          <div className="footer__categories">
            <div className="footer__category">
              <p className="footer__category-title">Axivon Links</p>
              <ul className="footer__category-items">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} rel="noreferrer noopener">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__category">
              <p className="footer__category-title">Contact</p>
              <ul className="footer__category-items">
                <li>
                  <a href="tel:+16464348013">(646) 434-8013</a>
                </li>
                <li>
                  <a href="mailto:jamsdavid332@gmail.com">
                    jamsdavid332@gmail.com
                  </a>
                </li>
                <li style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>
                  Founder: Ali Sher
                </li>
                <li style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>
                  CEO: Ali Hamza
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom: Copyright + Social */}
        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <p className="footer__copyright">© {year} Axivon Logistics LLC</p>
            <ul className="footer__links">
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms &amp; Conditions</a>
              </li>
              <li>
                <a href="#">Cookies</a>
              </li>
            </ul>
          </div>

          <ul className="footer__social-icons">
            {socialIcons.map((icon) => (
              <li key={icon.label}>
                <a
                  href={icon.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={icon.label}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={icon.src} alt={icon.label} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
