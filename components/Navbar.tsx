import Image from "next/image";

export default function Navbar() {
  return (
    <header className="global-navigation">
      <div className="global-navigation__container">
        {/* Logo */}
        <a href="/" className="global-navigation__logo" aria-label="Axivon Logistics LLC – Home">
          <Image
            src="/logo.png"
            alt="Axivon Logistics LLC"
            width={160}
            height={52}
            priority
            style={{ objectFit: "contain", height: "52px", width: "auto" }}
          />
        </a>

        {/* Right side nav items */}
        <div className="global-navigation__items-wrapper">
          <ul className="global-navigation__items" role="menubar">
            <li className="global-navigation__item" role="menuitem">
              <a href="#latest-content" className="link link--primary">
                <span>Latest Logistics Insights</span>
              </a>
            </li>
          </ul>

          <div className="global-navigation__cta">
            <a href="mailto:jamsdavid332@gmail.com" className="btn btn--primary" id="nav-cta">
              <span>Contact the Axivon Team</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
