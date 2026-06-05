import HeroIll from '../assets/hero-illustration.svg';



export default function HeroSection({ quickFacts, services }) {
  const handleRequestVisit = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    window.history.replaceState(null, '', '#contact');
  };

  return (
    <section className="hero-section py-5 py-lg-6">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 reveal">
            <div className="eyebrow mb-3">Trusted local pest control in Guntur</div>
            <h1 className="display-heading text-white mb-3">Book pest control service today.</h1>
            <p className="lead text-white-75 mb-4">
              Fast doorstep service for termite, cockroach, rodent, mosquito, bed bug, and ant control.
              Built for homes, apartments, restaurants, offices, and industrial spaces.
            </p>
            <div className="mb-3">
              <span className="badge bg-warning text-dark px-3 py-2 fs-5">
                We use odorless chemicals, family & pet-safe treatments
    
              </span>
              
            </div>
            <h4 className="text-white mb-4">📞 +91 98662 60791</h4>
            <div className="d-flex flex-wrap gap-2 mb-4">
              {quickFacts.map((fact) => (
                <span key={fact} className="fact-pill">
                  {fact}
                </span>
              ))}
            </div>
            <div className="d-flex flex-wrap gap-3">
              <a className="btn btn-warning btn-lg px-4 fw-semibold" href="tel:+919866260791">
                Call Now
              </a>
              <a className="btn btn-outline-light btn-lg px-4" href="#services">
                Explore Services
              </a>
            </div>
            <div className="hero-metrics mt-5">
              <div>
                <strong>120+</strong>
                <span>service locations</span>
              </div>
              <div>
                <strong>16+</strong>
                <span>years of experience</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>booking support</span>
              </div>
            </div>
          </div>

          <div className="col-lg-6 reveal reveal-delay-1">
            <div className="hero-card shadow-lg">
              <div className="hero-card-top">
                <div>
                  <span className="mini-label">Fast quote</span>
                  <h2 className="h4 text-white mb-0">Need help with an infestation?</h2>
                </div>
                <a className="hero-phone" href="tel:+919866260791">
                  +91 98662 60791
                </a>
              </div>
              <div className="mt-4 text-center hero-illustration-wrap">
                <img
                  src={HeroIll}
                  alt="SPK Pest Control — professional technician illustration"
                  className="hero-illustration-img"
                />
              </div>
              <div className="service-preview-grid mt-4">
                {services.slice(0, 4).map((service) => (
                  <article key={service.title} className="preview-card">
                    {service.icon ? (
                      <img
                        src={service.icon}
                        alt={service.title}
                        width="36"
                        height="36"
                        className="preview-card-icon"
                      />
                    ) : (
                      <span>{service.badge}</span>
                    )}
                    <h3>{service.title}</h3>
                  </article>
                ))}
              </div>
              <div className="hero-info mt-4">
                <p className="mb-3">
                  We focus on practical, safe, and effective treatments tailored to the pest problem and the property.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <a className="btn btn-warning fw-semibold" href="https://wa.me/919866260791" target="_blank" rel="noreferrer">
                    WhatsApp Us
                  </a>
                  <a className="btn btn-dark text-white" href="#contact" onClick={handleRequestVisit}>
                    Request Visit
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
