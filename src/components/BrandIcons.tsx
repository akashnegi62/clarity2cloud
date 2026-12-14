import React from 'react';
import { ENTERPRISE_INTEGRATIONS } from '../data/verityData';

export function ThqMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.5 9.5H21.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M10.5 9.5V19.5" stroke="#71717a" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M17.5 9.5V19.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M10.5 14.5H17.5" stroke="#71717a" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export type EnterpriseSystem = (typeof ENTERPRISE_INTEGRATIONS)[number];

export function EnterpriseGlyph({
  name,
  className = 'w-5 h-5',
}: {
  name: EnterpriseSystem;
  className?: string;
}) {
  switch (name) {
    case 'Salesforce':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M17.5 17.5H7.2a3.6 3.6 0 01-.5-7.16A4.7 4.7 0 0115.6 8.8a3.9 3.9 0 011.9 8.7z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'SAP':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 7h18l-4 10H3V7z" fill="#ffffff" />
          <text x="5.5" y="14.5" fill="#000000" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
            SAP
          </text>
        </svg>
      );
    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4.5 15.5c4.5 3.2 10.5 3.2 15 0M17.5 13.8l2.2 1.7-1.2 2.4"
            stroke="#d4d4d8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 11.5L9 6l2.5 5.5M7.3 9.8h3.4M13.5 6l1.3 5.5L16.3 7l1.5 4.5L19 6"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Microsoft Azure':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M13 4L5.5 18.5h4.2L15 8.2 13 4z" fill="#d4d4d8" />
          <path d="M13.8 10.5l-3.6 8H20l-6.2-8z" fill="#ffffff" />
        </svg>
      );
    case 'Google Cloud':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M16.8 17.5H7.5a3.8 3.8 0 01-.4-7.58A5 5 0 0116.5 8.8a3.9 3.9 0 01.3 8.7z"
            stroke="#ffffff"
            strokeWidth="1.9"
          />
          <circle cx="12" cy="13" r="2.2" fill="#d4d4d8" />
        </svg>
      );
    case 'ServiceNow':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="#ffffff" strokeWidth="2.4" />
          <circle cx="12" cy="12" r="2.6" fill="#d4d4d8" />
        </svg>
      );
    case 'HubSpot':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="13.5" cy="12" r="3.6" stroke="#ffffff" strokeWidth="2" />
          <circle cx="6.5" cy="15.5" r="2" fill="#d4d4d8" />
          <circle cx="13.5" cy="5.5" r="1.8" fill="#ffffff" />
          <path d="M8.2 14.5l2.4-1.3M13.5 7.3v1.1" stroke="#d4d4d8" strokeWidth="1.8" />
        </svg>
      );
    case 'Oracle':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3.5" y="8" width="17" height="8" rx="4" stroke="#ffffff" strokeWidth="2.4" />
        </svg>
      );
    case 'Slack':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="9" y="2.5" width="2.6" height="8" rx="1.3" fill="#ffffff" />
          <rect x="2.5" y="9" width="8" height="2.6" rx="1.3" fill="#d4d4d8" />
          <rect x="12.4" y="13.5" width="2.6" height="8" rx="1.3" fill="#ffffff" />
          <rect x="13.5" y="12.4" width="8" height="2.6" rx="1.3" fill="#d4d4d8" />
          <rect x="12.4" y="2.5" width="2.6" height="8" rx="1.3" fill="#d4d4d8" />
          <rect x="2.5" y="12.4" width="8" height="2.6" rx="1.3" fill="#ffffff" />
          <rect x="9" y="13.5" width="2.6" height="8" rx="1.3" fill="#d4d4d8" />
          <rect x="13.5" y="9" width="8" height="2.6" rx="1.3" fill="#ffffff" />
        </svg>
      );
    case 'Microsoft 365':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="1" fill="#ffffff" />
          <rect x="13" y="4" width="7" height="7" rx="1" fill="#a1a1aa" />
          <rect x="4" y="13" width="7" height="7" rx="1" fill="#d4d4d8" />
          <rect x="13" y="13" width="7" height="7" rx="1" fill="#ffffff" />
        </svg>
      );
    case 'Zoho':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="7" width="4.2" height="10" rx="1" fill="#ffffff" />
          <rect x="8.2" y="7" width="4.2" height="10" rx="1" fill="#a1a1aa" />
          <rect x="13.4" y="7" width="4.2" height="10" rx="1" fill="#e4e4e7" />
          <rect x="18.6" y="7" width="2.8" height="10" rx="1" fill="#71717a" />
        </svg>
      );
    case 'Jira':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3l8 8-3.5 3.5L12 10l-4.5 4.5L4 11l8-8z" fill="#ffffff" />
          <path d="M12 12l4.5 4.5L12 21l-4.5-4.5L12 12z" fill="#a1a1aa" />
        </svg>
      );
  }
}
