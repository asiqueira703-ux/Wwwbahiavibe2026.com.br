
import React from 'react';
import { toast } from 'react-toastify';

export const useSmartMonetization = () => {
  const handlePartnerClick = async (partnerName: string, externalLink: string, type: 'Instagram' | 'Booking' | 'Official') => {
    if (type === 'Instagram') {
      window.open(externalLink, '_blank');
      return;
    }

    let refCode = localStorage.getItem('BAHIAVIBE_REF_USER');
    if (!refCode) {
      refCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      localStorage.setItem('BAHIAVIBE_REF_USER', refCode);
    }
    
    const shareUrl = `${window.location.origin}/?ref=${refCode}&dest=${encodeURIComponent(partnerName)}`;

    // Simulação de metadados geográficos (em um app real viria de geolocalização ou IP)
    const countries = ['USA', 'Brazil', 'Germany', 'Portugal', 'France', 'Argentina'];
    const states = ['SP', 'BA', 'RJ', 'FL', 'NY', 'TX'];
    
    const stats = JSON.parse(localStorage.getItem('BAHIAVIBE_STATS') || '{"clicks": 0, "leads": []}');
    stats.clicks += 1;
    stats.leads.push({
      partner: partnerName,
      timestamp: new Date().toISOString(),
      type: type,
      metadata: {
        location: {
          country: countries[Math.floor(Math.random() * countries.length)],
          state: states[Math.floor(Math.random() * states.length)]
        },
        device: /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop',
        source: document.referrer || 'Direct'
      }
    });
    localStorage.setItem('BAHIAVIBE_STATS', JSON.stringify(stats));

    // Fix: Wrapping emoji in span via React.createElement to satisfy ToastIcon type in .ts file
    toast.success(`Redirecionando para ${partnerName}...`, {
      icon: React.createElement('span', null, '💎'),
      position: 'top-center'
    });

    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch (err) {}

    window.open(externalLink, '_blank');
  };

  return { handlePartnerClick };
};
