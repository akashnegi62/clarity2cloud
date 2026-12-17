import React, { useEffect } from 'react';
import { LegalPage } from '../components/SecondaryPages';
import { PageRoute } from '../data/verityData';

export default function CookiePolicyPage({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  useEffect(() => {
    document.title = 'Cookie Policy | Clarity2Cloud Technology';
  }, []);
  return <LegalPage type="refund" onNavigate={onNavigate} />;
}
