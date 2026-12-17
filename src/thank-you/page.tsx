import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PageRoute } from '../data/verityData';
import { RollingButton } from '../components/MotionPrimitives';

interface ThankYouPageProps {
  onNavigate: (page: PageRoute) => void;
}

export default function ThankYouPage({ onNavigate }: ThankYouPageProps) {
  useEffect(() => {
    document.title = 'Thank You | Clarity2Cloud Technology';
  }, []);

  return (
    <div className="bg-white text-black pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-xl px-5 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black text-white">
          <Check className="w-8 h-8" />
        </div>
        <h1 className="display mt-6 text-3xl sm:text-4xl font-semibold text-black">
          Consultation Request Received
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600 max-w-md mx-auto">
          Thank you for reaching out. Our enterprise architecture team will review your scope and contact you within 24 hours.
        </p>
        <div className="mt-10 flex justify-center">
          <RollingButton
            variant="primary"
            onClick={() => onNavigate('home')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Return to Home
          </RollingButton>
        </div>
      </div>
    </div>
  );
}
