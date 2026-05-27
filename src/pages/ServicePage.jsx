import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import FloatingActions from '../components/FloatingActions';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import { serviceBySlug, serviceDetails, serviceFaqs, services } from '../data';
import { setPageMetadata } from '../seo';

const serviceHighlights = [
  'Inspection-led treatment plan',
  'Residential and commercial support',
  'Safe, practical prevention guidance',
  'WhatsApp booking available',
];

export default function ServicePage() {
  const { slug } = useParams();
  const service = serviceBySlug[slug];

  useEffect(() => {
    if (!service) {
      setPageMetadata({
        title: 'Service not found | SPK Pest Control',
        description: 'The requested pest control service page does not exist.',
      });
      return;
    }

    setPageMetadata({
      title: `${service.title} in Guntur | SPK Pest Control`,
      description: `${service.title} in Guntur. ${service.focus}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.focus,
          areaServed: 'Guntur',
          provider: {
            '@type': 'LocalBusiness',
            name: 'SPK Pest Control',
            telephone: '+91 98662 60791',
            url: 'https://gunturpestcontrol.in/',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: (serviceFaqs[service.slug] || []).map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    });
  }, [service]);

  if (!service) {
    return (
      <div className="site-shell min-vh-100 d-flex align-items-center justify-content-center px-3 text-center">
        <div className="container py-5">
          <h1 className="display-heading text-white mx-auto">Service not found.</h1>
          <p className="text-white-75 mb-4">The requested service page does not exist.</p>
          <Link className="btn btn-warning fw-semibold px-4" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="site-shell">
      <div className="backdrop-grid" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <SiteHeader menuOpen={false} onToggleMenu={() => {}} onNavigate={() => {}} showMenuToggle={false} />

      <main>
        <section className="hero-section py-5 py-lg-6">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-7 reveal">
                {/* Service pest icon large */}
                {service.icon && (
                  <div className="service-page-icon-wrap mb-4">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="service-page-icon"
                      width="80"
                      height="80"
                    />
                  </div>
                )}
                <div className="eyebrow mb-3">Service detail</div>
                <h1 className="display-heading text-white mb-3">{service.title}</h1>
                <p className="lead text-white-75 mb-4">{service.description}</p>
                <p className="text-white-75 mb-4">{service.focus}</p>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  {serviceHighlights.map((item) => (
                    <span key={item} className="fact-pill">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="d-flex flex-wrap gap-3">
                  <a className="btn btn-warning btn-lg px-4 fw-semibold" href="tel:+919866260791">
                    Call Now
                  </a>
                  <a className="btn btn-outline-light btn-lg px-4" href="https://wa.me/919866260791" target="_blank" rel="noreferrer">
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="col-lg-5 reveal reveal-delay-1">
                <div className="hero-card shadow-lg">
                  <div className="hero-card-top">
                    <div>
                      <span className="mini-label">{service.badge}</span>
                      <h2 className="h4 text-white mb-0">Why this service matters</h2>
                    </div>
                  </div>
                  <div className="service-preview-grid mt-4">
                    {services.map((item) => (
                      <article key={item.slug} className="preview-card">
                        {item.icon ? (
                          <img
                            src={item.icon}
                            alt={item.title}
                            width="36"
                            height="36"
                            className="preview-card-icon"
                          />
                        ) : (
                          <span>{item.badge}</span>
                        )}
                        <h3>{item.title}</h3>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block py-5 py-lg-6">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6 reveal">
                <div className="section-heading mb-4">
                  <span className="section-kicker">What we cover</span>
                  <h2>Focused treatment for the most common problem areas.</h2>
                </div>
                <div className="about-panel h-100">
                  <ul className="about-list mb-0">
                    {(serviceDetails[service.slug]?.includes || []).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 reveal reveal-delay-1">
                <div className="section-heading mb-4">
                  <span className="section-kicker">Warning signs</span>
                  <h2>Look for these indicators before the issue spreads.</h2>
                </div>
                <div className="about-panel h-100">
                  <ul className="about-list mb-0">
                    {(serviceDetails[service.slug]?.signs || []).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={service.slug === 'ant-control' ? 'section-block py-3 py-lg-4' : 'section-block py-5 py-lg-6'}>
          <div className="container">
            <div className={service.slug === 'ant-control' ? 'section-heading mb-3 mb-lg-4 reveal' : 'section-heading mb-4 mb-lg-5 reveal'}>
              <span className="section-kicker">FAQ</span>
              <h2>Common questions about {service.title.toLowerCase()}.</h2>
            </div>
            <div className="accordion reveal" id={`faq-${service.slug}`}>
              {(serviceFaqs[service.slug] || []).map((faq, index) => (
                <div className="accordion-item" key={faq.question}>
                  <h3 className="accordion-header" id={`heading-${service.slug}-${index}`}>
                    <button
                      className={`accordion-button ${index === 0 ? '' : 'collapsed'}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#collapse-${service.slug}-${index}`}
                      aria-expanded={index === 0 ? 'true' : 'false'}
                      aria-controls={`collapse-${service.slug}-${index}`}
                    >
                      {faq.question}
                    </button>
                  </h3>
                  <div
                    id={`collapse-${service.slug}-${index}`}
                    className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                    aria-labelledby={`heading-${service.slug}-${index}`}
                    data-bs-parent={`#faq-${service.slug}`}
                  >
                    <div className="accordion-body">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block py-5 py-lg-6">
          <div className="container">
            <div className="cta-panel reveal">
              <div className="row g-4 align-items-center">
                <div className="col-lg-8">
                  <span className="section-kicker">Book this service</span>
                  <h2 className="text-white mb-3">Need {service.title.toLowerCase()} in Guntur?</h2>
                  <p className="text-white-75 mb-0">
                    Call or WhatsApp now and we will help you plan the right treatment for your property.
                  </p>
                </div>
                <div className="col-lg-4">
                  <div className="d-grid gap-2">
                    <a className="btn btn-warning fw-semibold" href="tel:+919866260791">
                      Call Now
                    </a>
                    <a className="btn btn-outline-light fw-semibold" href="https://wa.me/919866260791" target="_blank" rel="noreferrer">
                      WhatsApp Booking
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
