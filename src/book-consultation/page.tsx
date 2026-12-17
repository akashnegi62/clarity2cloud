import React, { useEffect } from 'react';
import { BriefRequestPage } from '../components/SecondaryPages';
import { PageRoute } from '../data/verityData';

export default function BookConsultationPage({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  useEffect(() => {
    document.title = 'Book a Consultation | Clarity2Cloud Technology';
  }, []);
  return <BriefRequestPage onNavigate={onNavigate} />;
}
