import React from 'react';

export function PartnerGlyph({
  id,
  className = 'w-5 h-5',
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case 'nvidia':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#76B900" />
          <path
            d="M6.5 12.2c1.8-2.9 5.3-4.1 8.5-2.7 1.3.6 2.3 1.7 2.8 3-.9 1.6-2.5 2.7-4.4 2.9-2.2.3-4.4-.8-5.5-2.7"
            stroke="#ffffff"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="12.5" cy="12" r="1.5" fill="#ffffff" />
        </svg>
      );
    case 'huggingface':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#FF9D00" />
          <circle cx="9.2" cy="10.2" r="1.2" fill="#18181B" />
          <circle cx="14.8" cy="10.2" r="1.2" fill="#18181B" />
          <path
            d="M8.5 14c1 1.6 2.2 2.2 3.5 2.2s2.5-.6 3.5-2.2"
            stroke="#18181B"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'anthropic':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9.8 5L4.2 19h2.9l1.2-3.2h5.2l1.2 3.2h2.9L12 5H9.8zm-.7 8.4l1.8-4.9 1.8 4.9H9.1z" fill="#D97757" />
          <path d="M14.2 5l5.6 14h-2.8l-5.6-14h2.8z" fill="#18181B" />
        </svg>
      );
    case 'databricks':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 8.5L12 4l9 4.5-9 4.5-9-4.5z" fill="#FF3621" />
          <path
            d="M3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"
            stroke="#FF3621"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'snowflake':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 5L12 7.2 14.5 5M9.5 19L12 16.8 14.5 19"
            stroke="#29B5E8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mistral':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="4" height="4" fill="#FFD800" />
          <rect x="17" y="4" width="4" height="4" fill="#FFD800" />
          <rect x="3" y="8" width="8" height="4" fill="#FFAF00" />
          <rect x="13" y="8" width="8" height="4" fill="#FFAF00" />
          <rect x="3" y="12" width="18" height="4" fill="#FF8205" />
          <rect x="3" y="16" width="5" height="4" fill="#FA500F" />
          <rect x="10" y="16" width="4" height="4" fill="#FA500F" />
          <rect x="16" y="16" width="5" height="4" fill="#FA500F" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 15.5c4.8 3.2 11.2 3.2 16 0M17.5 13.8l2.5 1.7-1.2 2.4"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 11.5L9 6l2.5 5.5M7.3 9.8h3.4M13.5 6l1.3 5.5L16.3 7l1.5 4.5L19 6"
            stroke="#232F3E"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'azure':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12.8 4L5 19h4.6l5.4-10.6L12.8 4z" fill="#0078D4" />
          <path d="M13.6 10.2l-3.8 8.8H20l-6.4-8.8z" fill="#50E6FF" />
        </svg>
      );
    case 'gcp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M16.8 17.5H7.5a3.8 3.8 0 01-.4-7.58A5 5 0 0116.5 8.8a3.9 3.9 0 01.3 8.7z"
            stroke="#4285F4"
            strokeWidth="2"
          />
          <circle cx="9.8" cy="13.2" r="1.5" fill="#EA4335" />
          <circle cx="14.2" cy="13.2" r="1.5" fill="#34A853" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon
            points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
            fill="#326CE5"
          />
          <circle cx="12" cy="12" r="3" stroke="#ffffff" strokeWidth="1.7" />
          <path d="M12 5.5v3.5M12 15v3.5M6.5 8.8l3 1.7M14.5 13.5l3 1.7M17.5 8.8l-3 1.7M9.5 13.5l-3 1.7" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'terraform':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 4l5.2 3v6L3 10V4z" fill="#7B42BC" />
          <path d="M9.4 7.7L14.6 10.7v6l-5.2-3v-6z" fill="#7B42BC" />
          <path d="M9.4 14.8L14.6 17.8V21l-5.2-3v-3.2z" fill="#5C4EE5" />
          <path d="M21 7.7l-5.2 3v6l5.2-3v-6z" fill="#5C4EE5" />
        </svg>
      );
    case 'gpumonk':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#18181B" />
          <rect x="8.5" y="8.5" width="7" height="7" rx="1.2" stroke="#ffffff" strokeWidth="1.6" />
          <path d="M9 2.5v2M15 2.5v2M9 19.5v2M15 19.5v2M2.5 9h2M2.5 15h2M19.5 9h2M19.5 15h2" stroke="#18181B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M17.6 16.5H6.5a3.2 3.2 0 01-.3-6.38A4.6 4.6 0 0115.1 9a3.5 3.5 0 012.5 7.5z"
            fill="#F38020"
          />
          <path d="M17.5 12.2h3.2M18.6 14.5h2.2" stroke="#FAAD3F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'crowdstrike':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3 7l9 5 9-5-4.5 9L12 13.5 7.5 16 3 7z" fill="#E01F26" />
          <path d="M12 13.5L9.2 19h5.6L12 13.5z" fill="#18181B" />
        </svg>
      );
    case 'okta':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#007DC1" />
          <circle cx="12" cy="12" r="3.6" fill="#ffffff" />
        </svg>
      );
    case 'vault':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 5l8 15L20 5H4z" fill="#111111" />
          <circle cx="12" cy="9.5" r="1.4" fill="#FFD814" />
        </svg>
      );
    case 'wiz':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="4" fill="#2B6AFF" />
          <path
            d="M6.8 9l2.1 6.5L12 10.2l3.1 5.3L17.2 9"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ritvam':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3l7 3v5.5c0 4.6-3 8.5-7 9.5-4-1-7-4.9-7-9.5V6l7-3z"
            fill="#059669"
          />
          <path
            d="M9.2 12.2l1.9 1.9 3.9-4"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'datadog':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#632CA6" />
          <path
            d="M8.5 8.5l2 2.2h3l2-2.2 1 4.8-2.2 3.2H9.7l-2.2-3.2 1-4.8z"
            fill="#ffffff"
          />
          <circle cx="10.4" cy="12.2" r="0.9" fill="#632CA6" />
          <circle cx="13.6" cy="12.2" r="0.9" fill="#632CA6" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12c0 4.2 2.72 7.76 6.5 9.02.48.09.65-.2.65-.46 0-.23-.01-.98-.01-1.78-2.64.57-3.2-1.12-3.2-1.12-.43-1.1-1.06-1.39-1.06-1.39-.87-.59.07-.58.07-.58.96.07 1.46.98 1.46.98.85 1.46 2.24 1.04 2.78.79.09-.62.33-1.04.61-1.28-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.88.98-2.55-.1-.24-.43-1.21.09-2.52 0 0 .8-.26 2.62.97a9.1 9.1 0 014.76 0c1.82-1.23 2.61-.97 2.61-.97.52 1.31.19 2.28.1 2.52.61.67.98 1.51.98 2.55 0 3.65-2.22 4.45-4.34 4.68.34.3.65.88.65 1.77 0 1.28-.01 2.31-.01 2.63 0 .26.17.56.66.46A9.5 9.5 0 0021.5 12c0-5.25-4.25-9.5-9.5-9.5z"
            fill="#181717"
          />
        </svg>
      );
    case 'servicenow':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#293E40" strokeWidth="2.8" />
          <circle cx="12" cy="12" r="3" fill="#62D84E" />
        </svg>
      );
    case 'jira':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12.2 3.2l7.8 7.8-3.4 3.4-4.4-4.4-4.4 4.4-3.4-3.4 7.8-7.8z" fill="#2684FF" />
          <path d="M12.2 12l4.4 4.4-4.4 4.4-4.4-4.4L12.2 12z" fill="#0052CC" />
        </svg>
      );
    case 'grafana':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="#F46800" strokeWidth="2.4" strokeDasharray="34 8" />
          <circle cx="12" cy="12" r="3.2" fill="#F46800" />
        </svg>
      );
    case 'slack':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="9" y="2.8" width="2.6" height="7.6" rx="1.3" fill="#36C5F0" />
          <rect x="2.8" y="9" width="7.6" height="2.6" rx="1.3" fill="#36C5F0" />
          <rect x="12.4" y="2.8" width="2.6" height="7.6" rx="1.3" fill="#2EB67D" />
          <rect x="13.6" y="9" width="7.6" height="2.6" rx="1.3" fill="#2EB67D" />
          <rect x="12.4" y="13.6" width="2.6" height="7.6" rx="1.3" fill="#ECB22E" />
          <rect x="13.6" y="12.4" width="7.6" height="2.6" rx="1.3" fill="#ECB22E" />
          <rect x="9" y="13.6" width="2.6" height="7.6" rx="1.3" fill="#E01E5A" />
          <rect x="2.8" y="12.4" width="7.6" height="2.6" rx="1.3" fill="#E01E5A" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" fill="#18181B" />
        </svg>
      );
  }
}
