import { Link, useNavigate } from 'react-router-dom';
import { useCallback, useEffect, useRef } from 'react';
import LogoSvg from '../assets/logo.svg';

export default function SiteHeader({ menuOpen, onToggleMenu, onNavigate, showMenuToggle = true }) {
  const navigate = useNavigate();
  const navRef = useRef(null);

  const handleNav = useCallback(
    (e, to) => {
      if (e && e.preventDefault) e.preventDefault();
      try {
        onNavigate?.();
      } catch (err) {
        // ignore
      }
      const delay = menuOpen ? 160 : 0;
      setTimeout(() => navigate(to), delay);
    },
    [menuOpen, navigate, onNavigate]
  );

  useEffect(() => {
    function handleDocClick(e) {
      if (!menuOpen || !showMenuToggle) return;
      const el = navRef.current;
      if (el && !el.contains(e.target)) onNavigate?.();
    }

    function handleKey(e) {
      if (e.key === 'Escape' && menuOpen) onNavigate?.();
    }

    document.addEventListener('mousedown', handleDocClick);
    document.addEventListener('touchstart', handleDocClick);
    document.addEventListener('keydown', handleKey);

    return () => {
      document.removeEventListener('mousedown', handleDocClick);
      document.removeEventListener('touchstart', handleDocClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen, onNavigate, showMenuToggle]);

  return (
    <>
      <nav ref={navRef} className="navbar navbar-expand-lg navbar-dark main-nav py-3">
        <div className="container">
          <Link className="navbar-brand brand-mark" to="/" onClick={(e) => handleNav(e, '/')}>
            <img src={LogoSvg} alt="SPK Pest Control Logo" width="48" height="48" className="brand-logo-img" />
            <span>
              <strong>SPK Pest Control</strong>
              <small>Guntur</small>
            </span>
          </Link>

          {showMenuToggle ? (
            <button
              className="navbar-toggler"
              type="button"
              onClick={onToggleMenu}
              aria-controls="mainNav"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
          ) : null}

          <div className={`collapse navbar-collapse ${showMenuToggle ? (menuOpen ? 'show' : '') : 'show'}`} id="mainNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li className="nav-item">
                <Link className="nav-link" to="/#services" onClick={(e) => handleNav(e, '/#services')}>
                  Services
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/#locations" onClick={(e) => handleNav(e, '/#locations')}>
                  Locations
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/#process" onClick={(e) => handleNav(e, '/#process')}>
                  How it works
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/#reviews" onClick={(e) => handleNav(e, '/#reviews')}>
                  Reviews
                </Link>
              </li>
              <li className="nav-item ms-lg-3">
                <Link className="btn btn-warning fw-semibold px-4" to="/#contact" onClick={(e) => handleNav(e, '/#contact')}>
                  Book Now
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
