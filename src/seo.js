export function setPageMetadata({ title, description, jsonLd }) {
  document.title = title;

  let meta = document.querySelector('meta[name="description"]');

  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    document.head.appendChild(meta);
  }

  meta.setAttribute('content', description);

  const existing = document.querySelector('script[data-page-jsonld="true"]');
  if (existing) {
    existing.remove();
  }

  if (jsonLd) {
    const scripts = Array.isArray(jsonLd) ? jsonLd : [jsonLd];

    scripts.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-jsonld', `true-${index}`);
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }
}