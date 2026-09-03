import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { config } from '../../../config';

export default function SEO({ 
  title = "MACHÁ — The Future of Premium Matcha",
  description = "Experience the finest ceremonial grade matcha and specialty roasted teas. Modern café culture meets ancient tradition.",
  schema
}) {
  const location = useLocation();
  const siteUrl = config.siteUrl;
  const canonicalUrl = `${siteUrl}${location.pathname}`;

  useEffect(() => {
    if (title) {
      document.title = title;
      
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', title);
      
      let twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute('content', title);
    }

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
      
      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
      
      let twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', description);
    }

    if (siteUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
      
      let ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
    }

    if (schema) {
      let script = document.querySelector('#seo-schema');
      if (!script) {
        script = document.createElement('script');
        script.id = 'seo-schema';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    } else {
      let script = document.querySelector('#seo-schema');
      if (script) script.remove();
    }
  }, [title, description, canonicalUrl, schema, siteUrl]);

  return null;
}
