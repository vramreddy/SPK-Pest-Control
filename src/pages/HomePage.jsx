import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import FloatingActions from '../components/FloatingActions';
import HeroSection from '../components/HeroSection';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import {
  ContactSection,
  LocationsSection,
  ProcessSection,
  ReviewsSection,
  ServicesSection,
} from '../components/Sections';
import { locations, processSteps, quickFacts, services, testimonials } from '../data';
import { setPageMetadata } from '../seo';

export default function HomePage() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Choose service',
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      'Hello, I would like to book pest control service in Guntur.',
      `Name: ${formData.name || 'Not provided'}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      `Service: ${formData.service === 'Choose service' ? 'Not selected' : formData.service}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/919866260791?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setFormStatus('Your WhatsApp message is ready. Send it to complete the booking.');
    setFormData({
      name: '',
      phone: '',
      service: 'Choose service',
    });
  };

  const handleFieldChange = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    setPageMetadata({
      title: 'SPK Pest Control | Guntur',
      description:
        'SPK Pest Control provides termite, cockroach, rodent, mosquito, bed bug, and ant control in Guntur.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'SPK Pest Control',
        areaServed: 'Guntur',
        telephone: '+91 93924 61790',
        url: 'https://gunturpestcontrol.in/',
        serviceType: services.map((service) => service.title),
      },
    });
  }, []);

  useEffect(() => {
    const targetId = location.hash.replace('#', '');

    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(targetId);

    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [location.hash]);

  return (
    <div className="site-shell">
      <div className="backdrop-grid" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <SiteHeader menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((value) => !value)} onNavigate={closeMenu} />

      <main id="home">
        <HeroSection quickFacts={quickFacts} services={services} />
        <ContactSection
          formData={formData}
          formStatus={formStatus}
          onFieldChange={handleFieldChange}
          onSubmit={handleSubmit}
        />
        <ServicesSection services={services} />
        <LocationsSection locations={locations} />
        <ProcessSection processSteps={processSteps} />
        <ReviewsSection testimonials={testimonials} />
      </main>

      <SiteFooter />
      <FloatingActions />
    </div>
  );
}