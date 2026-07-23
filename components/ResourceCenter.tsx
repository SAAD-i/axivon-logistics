const resources = [
  {
    id: "dot",
    heading: "U.S. Department of Transportation",
    description: "U.S. Department of Transportation",
    href: "https://www.transportation.gov/",
  },
  {
    id: "ftc",
    heading: "U.S. Federal Trade Commission",
    description: "U.S. Federal Trade Commission",
    href: "https://www.ftc.gov/",
  },
  {
    id: "bts",
    heading: "Bureau of Transportation Statistics",
    description: "Bureau of Transportation Statistics",
    href: "https://www.bts.gov/",
  },
  {
    id: "fleets",
    heading: "Fleets Boost Spending on Technology Upgrades",
    description: "Fleets Boost Spending on Technology Upgrades",
    href: "https://www.ttnews.com/articles/itech-fleets-boost-spending-technology-upgrades",
  },
  {
    id: "fmcsa",
    heading: "Federal Motor Carrier Safety Administration",
    description: "Federal Motor Carrier Safety Administration",
    href: "https://www.fmcsa.dot.gov/",
  },
  {
    id: "scc",
    heading: "Supply Chain Council",
    description: "Supply Chain Council",
    href: "https://www.ascm.org/corporate-solutions/",
  },
];

export default function ResourceCenter() {
  return (
    <section className="resource-center" id="resource-center">
      <div className="container">
        <div className="resource-center__heading-wrap">
          <h2>Resource Center</h2>
          <p>
            Quick links to key industry data, statistics, white papers and
            government resources.
          </p>
        </div>

        <div className="resource-cards-grid">
          {resources.map((res) => (
            <div className="callout-card" key={res.id}>
              <h3 className="callout-card__heading">{res.heading}</h3>
              <p className="callout-card__description">{res.description}</p>
              <a
                href={res.href}
                target="_blank"
                rel="noreferrer noopener"
                className="link link--primary"
                id={`resource-link-${res.id}`}
              >
                <span>Learn More</span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
