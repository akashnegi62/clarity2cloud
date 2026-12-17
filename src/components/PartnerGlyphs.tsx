import React from 'react';

export function PartnerGlyph({
  id,
  className = 'w-5 h-5',
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    // Sovereign Intelligence
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gemini-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#8E75FF" />
              <stop offset="100%" stopColor="#E96D88" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.5c.8 5.2 4.3 8.7 9.5 9.5-5.2.8-8.7 4.3-9.5 9.5-.8-5.2-4.3-8.7-9.5-9.5 5.2-.8 8.7-4.3 9.5-9.5z"
            fill="url(#gemini-grad)"
          />
        </svg>
      );
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#10A37F" />
          <path
            d="M12 6.5l4.8 2.8v5.4L12 17.5l-4.8-2.8V9.3L12 6.5z"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 6.5v5.5m4.8-2.7L12 12m0 0l-4.8-2.7M12 12v5.5"
            stroke="#ffffff"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'neysa':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#6366F1" />
          <path
            d="M7.5 16.5V7.5l9 9V7.5"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nebius':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#2563EB" />
          <path
            d="M7.5 15.5c0-4.2 3-7 6.5-7 1.7 0 2.5 1 2.5 2.4 0 2.8-3.8 4.6-9 4.6z"
            fill="#ffffff"
          />
          <circle cx="14.2" cy="11.2" r="1.4" fill="#2563EB" />
        </svg>
      );
    case 'modal':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#166534" />
          <path
            d="M7 16V8l5 4.5L17 8v8"
            stroke="#4ADE80"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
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

    // Elastic AI Infrastructure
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
    case 'dell':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#007DB8" strokeWidth="2.2" />
          <path
            d="M7 9.5h2.2a2.5 2.5 0 010 5H7v-5zm5.2 2.2l1.8-1.8m-1.8 1.8l1.8 1.8m2.5-3.8v4.8h2"
            stroke="#007DB8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'truenas':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,3 20.5,7.8 20.5,16.2 12,21 3.5,16.2 3.5,7.8" fill="#0095D5" />
          <path
            d="M8.5 9.5h7M12 9.5v6.5"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'cisco':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 11v2.5M7.2 8.5v5.5M10.4 6v10M13.6 8.5v5.5M16.8 6v10M20 11v2.5"
            stroke="#049FD9"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'grandstream':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#0066B3" />
          <path
            d="M15.5 9.5A4.8 4.8 0 1016.5 14h-4"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'gigabyte':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="4" fill="#005BAC" />
          <path
            d="M15 9.2A4.2 4.2 0 1016 14h-3.8"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'supermicro':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="4" rx="1.2" fill="#C8102E" />
          <rect x="3" y="10" width="18" height="4" rx="1.2" fill="#18181B" />
          <rect x="3" y="15.5" width="18" height="4" rx="1.2" fill="#C8102E" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="#ffffff" />
          <circle cx="17.5" cy="12" r="0.8" fill="#ffffff" />
        </svg>
      );
    case 'asus':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 17L10.5 6h3L20 17h-3.4l-4.6-7.8L7.4 17H4z"
            fill="#00539B"
          />
          <rect x="9.5" y="13.5" width="5" height="2" fill="#00539B" />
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

    // Defensive AI & Data Resilience
    case 'paloalto':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 12l5-5 2.5 2.5-5 5L4 12z" fill="#FA582D" />
          <path d="M9.5 14.5l5-5 2.5 2.5-5 5-2.5-2.5z" fill="#18181B" />
          <path d="M12.5 9.5l5-5L20 7l-5 5-2.5-2.5z" fill="#FA582D" />
        </svg>
      );
    case 'fortinet':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="5" width="4.5" height="3.8" rx="0.8" fill="#EE3124" />
          <rect x="9.75" y="5" width="4.5" height="3.8" rx="0.8" fill="#EE3124" />
          <rect x="15.5" y="5" width="4.5" height="3.8" rx="0.8" fill="#EE3124" />
          <rect x="4" y="10.1" width="4.5" height="3.8" rx="0.8" fill="#EE3124" />
          <rect x="15.5" y="10.1" width="4.5" height="3.8" rx="0.8" fill="#EE3124" />
          <rect x="4" y="15.2" width="4.5" height="3.8" rx="0.8" fill="#EE3124" />
          <rect x="9.75" y="15.2" width="4.5" height="3.8" rx="0.8" fill="#EE3124" />
          <rect x="15.5" y="15.2" width="4.5" height="3.8" rx="0.8" fill="#EE3124" />
        </svg>
      );
    case 'sophos':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3l7 3v5.5c0 4.6-3 8.5-7 9.5-4-1-7-4.9-7-9.5V6l7-3z"
            fill="#005EB8"
          />
          <path
            d="M14.5 9.2c-1.8-.8-4.5-.2-4.5 1.5 0 1.8 4.8 1.2 4.8 3.2 0 1.6-2.8 2.2-4.8 1.3"
            stroke="#ffffff"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'okta':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="#007DC1" />
          <circle cx="12" cy="12" r="3.6" fill="#ffffff" />
        </svg>
      );
    case 'hexnode':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,3 19.5,7.5 19.5,16.5 12,21 4.5,16.5 4.5,7.5" fill="#0F172A" />
          <polygon points="12,7.5 15.8,9.8 15.8,14.2 12,16.5 8.2,14.2 8.2,9.8" stroke="#3B82F6" strokeWidth="1.8" />
        </svg>
      );
    case 'syteca':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#4F46E5" />
          <path
            d="M6.5 12c1.8-2.6 3.7-3.8 5.5-3.8s3.7 1.2 5.5 3.8c-1.8 2.6-3.7 3.8-5.5 3.8S8.3 14.6 6.5 12z"
            stroke="#ffffff"
            strokeWidth="1.7"
          />
          <circle cx="12" cy="12" r="1.6" fill="#ffffff" />
        </svg>
      );
    case 'acronis':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#00204D" />
          <path
            d="M12 6.5L7 17h2.7l1-2.3h2.6l1 2.3H17L12 6.5zm-.8 6.2L12 10.6l.8 2.1h-1.6z"
            fill="#ffffff"
          />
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
    case 'rubrik':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,3.5 19.5,7.8 19.5,16.2 12,20.5 4.5,16.2 4.5,7.8" stroke="#00B2A9" strokeWidth="2" />
          <circle cx="12" cy="7.5" r="1.6" fill="#00B2A9" />
          <circle cx="16" cy="14" r="1.6" fill="#00B2A9" />
          <circle cx="8" cy="14" r="1.6" fill="#00B2A9" />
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
    case 'tailscale':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="6.5" cy="7" r="1.8" fill="#A1A1AA" />
          <circle cx="12" cy="7" r="1.8" fill="#A1A1AA" />
          <circle cx="17.5" cy="7" r="1.8" fill="#A1A1AA" />
          <circle cx="6.5" cy="12.5" r="1.8" fill="#18181B" />
          <circle cx="12" cy="12.5" r="1.8" fill="#18181B" />
          <circle cx="17.5" cy="12.5" r="1.8" fill="#18181B" />
          <circle cx="6.5" cy="18" r="1.8" fill="#A1A1AA" />
          <circle cx="12" cy="18" r="1.8" fill="#18181B" />
          <circle cx="17.5" cy="18" r="1.8" fill="#A1A1AA" />
        </svg>
      );

    // AI-First DevOps & Operations
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path
            d="M8.5 15.5l6.5-6.5m0 0h-3.8m3.8 0v3.8"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'perforce':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#27272A" />
          <circle cx="9" cy="9" r="2" fill="#00A3E0" />
          <circle cx="15" cy="9" r="2" fill="#00A3E0" />
          <circle cx="9" cy="15" r="2" fill="#ffffff" />
          <path d="M11 9h2M9 11v2" stroke="#00A3E0" strokeWidth="1.6" />
        </svg>
      );
    case 'newrelic':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" fill="#008C99" />
          <polygon points="12,7 16.2,9.4 16.2,14.6 12,17 7.8,14.6 7.8,9.4" fill="#1CE783" />
          <polygon points="12,12 16.2,9.4 12,7 7.8,9.4" fill="#ffffff" />
        </svg>
      );
    case 'solarwinds':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="11.5" r="5" fill="#F99D1C" />
          <path
            d="M4 15.5h16M6 18.5h12"
            stroke="#18181B"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'vunet':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#0EA5E9" />
          <path
            d="M6.8 8.5L12 16.5l5.2-8"
            stroke="#ffffff"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'openobserve':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="11.2" cy="11.2" r="6.5" stroke="#F59E0B" strokeWidth="2.4" />
          <circle cx="11.2" cy="11.2" r="2.6" fill="#0EA5E9" />
          <path d="M16 16l4 4" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'autonomops':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#7C3AED" />
          <circle cx="12" cy="12" r="4.5" stroke="#ffffff" strokeWidth="1.9" />
          <circle cx="12" cy="12" r="1.5" fill="#ffffff" />
        </svg>
      );
    case 'elastic':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="5" width="14" height="3.5" rx="1.75" fill="#FEC514" />
          <rect x="4" y="10.25" width="16" height="3.5" rx="1.75" fill="#00BFB3" />
          <rect x="6" y="15.5" width="12" height="3.5" rx="1.75" fill="#F04E98" />
        </svg>
      );
    case 'thq':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#09090B" />
          <path
            d="M6.5 8.5h4.2M8.6 8.5v7M12.2 8.5v7M12.2 12h3.4M15.6 8.5v7"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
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
