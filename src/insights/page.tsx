import React, { useEffect } from 'react';
import InsightPage from '../insight/page';
import { PageRoute } from '../data/verityData';

export default function InsightsFolderPage({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  useEffect(() => {
    document.title = 'Insights & Perspectives | Clarity2Cloud Technology';
  }, []);
  return <InsightPage onNavigate={onNavigate} />;
}
