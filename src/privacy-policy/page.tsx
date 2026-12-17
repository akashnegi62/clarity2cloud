import React, { useEffect } from 'react';
import { LegalPage } from '../components/SecondaryPages';
import { PageRoute } from '../data/verityData';

export default function PrivacyPolicyPage({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  useEffect(() => {
    document.title = 'Privacy Policy | Clarity2Cloud Technology';
  }, []);
  return <LegalPage type="privacy" onNavigate={onNavigate} />;
}
