
import React, { useEffect } from 'react';
import { BAHIA_HOTELS, CAMAROTES_2026 } from '../constants';

const SEOMediator: React.FC = () => {
  useEffect(() => {
    // 1. Injeção de JSON-LD Global
    const globalSchema = {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      "name": "BahiaVibe Premium",
      "url": "https://bahiavibe.com",
      "logo": "https://cdn-icons-png.flaticon.com/512/291/291205.png",
      "sameAs": [
        "https://instagram.com/bahiavibe",
        "https://facebook.com/bahiavibe"
      ],
      "areaServed": ["World", "Brazil", "USA", "Europe"],
      "priceRange": "$$$"
    };

    const injectScript = (id: string, data: object) => {
      let script = document.getElementById(id);
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
      }
      script.innerHTML = JSON.stringify(data);
    };

    injectScript('json-ld-global', globalSchema);

    // 2. Meta Tags Internacionais
    const updateMeta = (name: string, content: string, isProperty = false) => {
      let meta = document.querySelector(isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        if (isProperty) meta.setAttribute('property', name);
        else meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // SEO Titles baseados em país/idioma
    document.title = "BahiaVibe Premium | Bahia Summer 2026 & Salvador Carnival VIP Access";
    
    updateMeta('description', 'The world-class portal for Bahia luxury travel. Book Resorts, VIP Transfers, and Official Carnival 2026 Tickets. Multi-currency support for global travelers.');
    updateMeta('keywords', 'Bahia Summer 2026, Salvador Carnival Tickets, Brazil Luxury Resorts, VIP Transfer Salvador, Bahia Travel Guide, Camarote Salvador 2026');
    
    // Hreflang para Google Internacional
    const languages = [
      { rel: 'alternate', hreflang: 'en', href: 'https://bahiavibe.com/en' },
      { rel: 'alternate', hreflang: 'pt', href: 'https://bahiavibe.com' },
      { rel: 'alternate', hreflang: 'es', href: 'https://bahiavibe.com/es' },
      { rel: 'alternate', hreflang: 'x-default', href: 'https://bahiavibe.com' }
    ];

    languages.forEach(lang => {
      let link = document.querySelector(`link[hreflang="${lang.hreflang}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', lang.rel);
        link.setAttribute('hreflang', lang.hreflang);
        link.setAttribute('href', lang.href);
        document.head.appendChild(link);
      }
    });

  }, []);

  return null;
};

export default SEOMediator;
