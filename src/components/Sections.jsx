import { Link } from 'react-router-dom';

export function ServicesSection({ services }) {
  return (
    <section id="services" className="section-block py-5 py-lg-6">
      <div className="container">
        <div className="section-heading mb-4 mb-lg-5 reveal">
          <span className="section-kicker">Services</span>
          <h2>Targeted pest solutions for homes and businesses.</h2>
          <p>
            Fast doorstep service across Guntur for all common pest problems — residential and commercial.
          </p>
        </div>
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-xl-4 reveal" style={{ animationDelay: `${index * 80}ms` }} key={service.title}>
              <article className="service-card h-100">
                <div className="service-icon-wrap">
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="service-pest-icon"
                    width="56"
                    height="56"
                  />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link className="service-link" to={`/services/${service.slug}`}>
                  Learn more
                </Link>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationsSection({ locations }) {
  return (
    <section id="locations" className="section-block py-5 py-lg-6">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-5 reveal">
            <div className="section-heading mb-4">
              <span className="section-kicker">Locations</span>
              <h2>Pest control service locations in Guntur.</h2>
              <p>We provide fast doorstep service across major localities in and around Guntur.</p>
            </div>
            <div className="location-panel">
              <p className="mb-0">
                Some of the main service areas include Chuttugunta, Lalapet, Manipuram, Old Guntur, Arundelpet, Auto Nagar,
                Nehru Nagar, Syamala Nagar, and Vasavi Nagar.
              </p>
            </div>
          </div>
          <div className="col-lg-7 reveal reveal-delay-1">
            <div className="location-grid">
              {locations.map((location) => (
                <div className="location-chip" key={location}>
                  <span className="dot" />
                  {location}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection({ processSteps }) {
  return (
    <section id="process" className="section-block py-5 py-lg-6">
      <div className="container">
        <div className="section-heading mb-4 mb-lg-5 reveal">
          <span className="section-kicker">Process</span>
          <h2>Simple booking. Clear inspection. Focused treatment.</h2>
        </div>
        <div className="row g-4">
          {processSteps.map((step, index) => (
            <div className="col-md-4 reveal" style={{ animationDelay: `${index * 100}ms` }} key={step.title}>
              <article className="process-card h-100">
                <div className="process-step-icon-wrap">
                  <img
                    src={step.icon}
                    alt={step.title}
                    className="process-step-icon"
                    width="48"
                    height="48"
                  />
                  <div className="process-step">0{index + 1}</div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection({ testimonials }) {
  return (
    <section id="reviews" className="section-block py-5 py-lg-6">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5 reveal">
            <div className="section-heading mb-4">
              <span className="section-kicker">Reviews</span>
              <h2>Real customers, real stories.</h2>
              <p>What our clients across Guntur say about SPK Pest Control.</p>
            </div>
            <div className="about-panel">
              <p className="mb-3">
                SPK Pest Control is built for quick local response, safe handling, and practical long-term prevention advice.
              </p>
              <ul className="about-list">
                <li>Residential pest control</li>
                <li>Commercial pest control</li>
                <li>Doorstep service across Guntur</li>
              </ul>
            </div>
          </div>
          <div className="col-lg-7 reveal reveal-delay-1">
            <div className="row g-4">
              {testimonials.map((item) => (
                <div className="col-md-4" key={item.name}>
                  <article className="testimonial-card h-100">
                    <div className="testimonial-stars mb-2">★★★★★</div>
                    <p className="quote">"{item.quote}"</p>
                    <div className="testimonial-author">{item.name}</div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ formData, formStatus, onFieldChange, onSubmit }) {
  return (
    <section id="contact" className="section-block py-5 py-lg-6 pb-6">
      <div className="container">
        <div className="cta-panel reveal">
          <div className="row g-4 align-items-center">
            <div className="col-lg-7">
              <span className="section-kicker">Book now</span>
              <h2 className="text-white mb-3">Need a same-day pest inspection in Guntur?</h2>
              <p className="text-white-75 mb-0">
                Call, WhatsApp, or send a quick request and we will guide you to the right service option.
              </p>
            </div>
            <div className="col-lg-5">
              <form className="contact-form" onSubmit={onSubmit}>
                <div className="row g-2">
                  <div className="col-6">
                    <input
                      className="form-control"
                      type="text"
                      placeholder="Your name"
                      aria-label="Your name"
                      value={formData.name}
                      onChange={(event) => onFieldChange('name', event.target.value)}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <input
                      className="form-control"
                      type="tel"
                      placeholder="Phone number"
                      aria-label="Phone number"
                      value={formData.phone}
                      onChange={(event) => onFieldChange('phone', event.target.value)}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <select
                      className="form-select"
                      aria-label="Select a service"
                      value={formData.service}
                      onChange={(event) => onFieldChange('service', event.target.value)}
                      required
                    >
                      <option value="Choose service" disabled>
                        Choose service
                      </option>
                      <option>Termite control</option>
                      <option>Cockroach control</option>
                      <option>Rodent control</option>
                      <option>Bed bug extermination</option>
                      <option>Ant control</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-warning w-100 fw-semibold" type="submit">
                      Send Request
                    </button>
                  </div>
                </div>
                {formStatus ? <p className="form-status mt-3 mb-0">{formStatus}</p> : null}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
