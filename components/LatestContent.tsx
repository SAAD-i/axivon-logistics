const articles = [
  {
    id: "retail-benchmark",
    href: "https://www.retailbenchmark.manh.com/",
    image:
      "https://images1.cmp.optimizely.com/assets/Retail+Benchmark+Featured+Image/Zz1hMWFjZTk5MjA2MjYxMWVlOGYzNzMyMjhlZWQzNGI2NA==",
    alt: "Unified Commerce for Specialty Retail research",
    heading: "2023 Unified Commerce for Specialty Retail",
    description:
      "Based on actual purchases, returns, and customer journeys across digital and physical channels, this first-of-its-kind research evaluates 124 global brands in 11 specialty retail segments covering 286 attributes.",
  },
  {
    id: "gartner-tms",
    href: "https://www.manh.com/our-insights/resources/research-reports/gartner-tms-magic-quadrant-report",
    image:
      "https://images3.cmp.optimizely.com/assets/Gartner_2025_Card.jpg/Zz02ZmU4MTkzYzA5OGUxMWYwOGM1ZjQ2MjVmYTBiZWM3Mg==",
    alt: "Gartner Magic Quadrant for TMS 2025",
    heading: "Axivon named a leader in Gartner Magic Quadrant for TMS",
    description:
      "See why Axivon Logistics LLC's TMS was named a Leader in the 2025 Gartner® Magic Quadrant™ for Transportation Management Systems — the only cloud-native 100% microservices solution in the Leaders Quadrant.",
  },
  {
    id: "gartner-wms",
    href: "#",
    image:
      "https://images4.cmp.optimizely.com/assets/WMS-MQ-insights-card.jpg/Zz01YWM3YTMxODIxMjMxMWYwYWU1ZDNhN2FhZjgyZWEwYg==",
    alt: "Gartner Magic Quadrant for WMS",
    heading: "Axivon named a leader in Gartner Magic Quadrant for WMS",
    description:
      "Axivon Logistics LLC has been named a 17-time leader in the Gartner Magic Quadrant and is recognized as a leading vendor to offer a 100% microservice cloud-native WMS.",
  },
  {
    id: "careers",
    href: "mailto:jamsdavid332@gmail.com",
    image:
      "https://images3.cmp.optimizely.com/assets/content-media-row_diversity.jpg/Zz1hYTQ1NzIyNGUwNzIxMWVkOGYxNGIyNjA3NDVmZjQzYQ==",
    alt: "Careers in Supply Chain at Axivon Logistics LLC",
    heading: "Browse latest Careers in Supply Chain at Axivon",
    description:
      "Take a look at the latest and most exciting career opportunities at Axivon Logistics LLC. We are always looking for talented professionals to join our growing team across the United States.",
  },
];

export default function LatestContent() {
  return (
    <section className="latest-content" id="latest-content">
      <div className="container">
        <div className="latest-content__heading-wrap">
          <h2>Latest Logistics Content from Axivon Logistics LLC</h2>
          <p>
            Browse our top links to the latest news &amp; developments shaping
            the logistics and supply chain commerce industry.
          </p>
        </div>

        <div className="image-cards-grid">
          {articles.map((article) => (
            <a
              key={article.id}
              className="image-card"
              href={article.href}
              target="_blank"
              rel="noreferrer noopener"
              id={`article-${article.id}`}
            >
              <div className="picture">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.image}
                  alt={article.alt}
                  loading="lazy"
                  width={528}
                  height={297}
                />
              </div>
              <div className="image-card__content">
                <h3 className="image-card__heading">{article.heading}</h3>
                <p className="image-card__description">{article.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
