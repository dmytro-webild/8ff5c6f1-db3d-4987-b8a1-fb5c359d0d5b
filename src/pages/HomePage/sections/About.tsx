import React from 'react';

export default function AboutSection(): React.JSX.Element {
  return (
    <div data-webild-section="about" id="about">
      <section aria-label="About Us" className="relative bg-background">
        <div className="w-content-width mx-auto flex flex-col items-center text-center gap-6">
          <div className="px-5 py-2 text-sm md:text-base card rounded-full w-fit border border-accent/30 font-medium">
            <span>About Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            About Us
          </h2>
          <p className="text-lg sm:text-xl text-accent max-w-content-width leading-relaxed">
            ER_landscaping.Co is a locally owned lawn care and landscaping company dedicated to giving homes and businesses yards they’re proud of. We show up on time, treat your property like our own, and back every job with a satisfaction guarantee. Whether it’s a weekly mow or a full landscape redesign, we bring the same care and attention to detail every time.
          </p>
        </div>
      </section>
    </div>
  );
}