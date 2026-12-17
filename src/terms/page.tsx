import React, { useEffect } from 'react';
import { LegalPage } from '../components/SecondaryPages';
import { PageRoute } from '../data/verityData';

export default function TermsPage({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  useEffect(() => {
    document.title = 'Terms of Service | Clarity2Cloud Technology';
  }, []);
  return <LegalPage type="terms" onNavigate={onNavigate} />;
}
