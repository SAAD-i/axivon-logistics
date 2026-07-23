export default function Hero() {
  return (
    <section className="general-masthead general-masthead--angle-overflow">
      <div className="general-masthead__inner container">
        <div className="general-masthead__content">
          <h1 className="general-masthead__heading">Axivon Logistics LLC</h1>
          <p className="general-masthead__description">
            Axivon Logistics LLC is your trusted partner for end-to-end supply
            chain solutions — delivering freight, fleet, and logistics services
            across the United States.
          </p>
        </div>
      </div>

      {/* Hero image — diagonal overflow to the right */}
      <div className="general-masthead__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images3.cmp.optimizely.com/assets/masthead_m_3pl.jpg/Zz05YjQxZmU2OGU4NjExMWVkOWFhYjA2MzEzMWQ4YzcwZQ=="
          alt="Axivon Logistics LLC – warehouse and freight operations"
          loading="eager"
          width={1563}
          height={879}
        />
      </div>
    </section>
  );
}
