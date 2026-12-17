import React, { useEffect } from 'react';

export default function ServicesPage() {
  useEffect(() => {
    document.title = 'All Services | Clarity2Cloud Technology';
  }, []);

  return (
    <section className="min-h-[60vh] bg-white text-black pt-32 sm:pt-40 pb-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <h1 className="display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.06] text-black [text-wrap:balance]">
          All Services
        </h1>
      </div>
    </section>
  );
}
