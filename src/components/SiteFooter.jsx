export default function SiteFooter() {
  return (
    <footer className="footer py-4">
      <div className="container d-flex flex-wrap justify-content-between gap-3 align-items-center text-white-50 small">
        <p className="mb-0">© 2026 SPK Pest Control. All rights reserved.</p>
        <div className="d-flex flex-wrap gap-3">
          <a className="footer-link" href="tel:+919866260791">
            +91 98662 60791
          </a>
          <a className="footer-link" href="https://wa.me/919866260791" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}