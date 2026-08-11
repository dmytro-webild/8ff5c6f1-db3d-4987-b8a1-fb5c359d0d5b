import React from 'react';
import { Award, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import TextAnimation from '@/components/ui/TextAnimation';
import ImageOrVideo from '@/components/ui/ImageOrVideo';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function AboutSection(): React.JSX.Element {
  const features = [
    {
      icon: Award,
      title: "15+ Years of Excellence",
      description: "Delivering award-winning landscape design, custom hardscaping, and premier outdoor living transformations."
    },
    {
      icon: ShieldCheck,
      title: "Licensed & Certified Crew",
      description: "Our master craftsmen and horticulturists guarantee structural integrity, safety, and meticulous detail."
    },
    {
      icon: Leaf,
      title: "Eco-Friendly Solutions",
      description: "Sustainable planting, smart irrigation, and native ecological designs built to flourish for generations."
    }
  ];

  const stats = [
    { value: "15+", label: "Years of Excellence" },
    { value: "1,200+", label: "Projects Completed" },
    { value: "100%", label: "Satisfaction Guaranteed" },
    { value: "25+", label: "Master Craftsmen" }
  ];

  return (
    <div data-webild-section="About">
      <section id="about" aria-label="About Us" className="relative bg-background overflow-hidden">
        <div className="flex flex-col mx-auto w-content-width">
          {/* Header Block */}
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="px-5 py-2 mb-2 text-base md:text-lg card rounded-full w-fit border border-accent/30 font-medium flex items-center gap-2">
              <Sparkles className="size-5 text-primary-cta" />
              <span>About ER Landscaping</span>
            </div>

            <TextAnimation
              text="Crafting Breathtaking Outdoor Living Spaces"
              variant="slide-up"
              gradientText={true}
              tag="h2"
              className="md:max-w-9/10 text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[1.05] font-extrabold tracking-tight text-center text-balance"
            />

            <TextAnimation
              text="At ER Landscaping, we blend architectural precision with natural beauty to design and build luxury outdoor sanctuaries that elevate your property and lifestyle."
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="md:max-w-8/10 text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-relaxed text-center text-balance text-accent mt-2"
            />

            <div className="flex flex-wrap justify-center gap-4 mt-4 md:mt-6">
              <Button
                text="Explore Our Services"
                href="#services"
                variant="primary"
                className="px-8 py-4 text-xl md:text-2xl font-semibold"
              />
              <Button
                text="Get Free Quote"
                href="#contact"
                variant="secondary"
                className="px-8 py-4 text-xl md:text-2xl font-semibold"
              />
            </div>
          </div>

          {/* Split Content Block */}
          <ScrollReveal variant="slide-up">
            <div className="flex flex-col lg:flex-row lg:items-stretch gap-8">
              {/* Left Column: Feature Cards */}
              <div className="flex flex-col justify-between gap-8 p-8 w-full lg:w-5/12 card rounded-theme shadow-xl">
                {features.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex flex-col gap-3">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center shrink-0 size-14 md:size-18 primary-button rounded-theme shadow-md">
                          <Icon className="size-7 md:size-9 text-primary-cta-text" strokeWidth={1.75} />
                        </div>
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-lg md:text-xl lg:text-2xl text-accent leading-relaxed mt-1">
                        {item.description}
                      </p>
                      {index < features.length - 1 && (
                        <div className="mt-6 border-b border-accent/20" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Media Container */}
              <div className="w-full lg:w-7/12 h-[500px] sm:h-[620px] md:h-[720px] lg:h-[850px] card rounded-theme overflow-hidden shadow-2xl relative">
                <ImageOrVideo
                  imageSrc=""
                  className="absolute inset-0 w-full h-full object-cover rounded-theme"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Stat Banner */}
          <ScrollReveal variant="slide-up" delay={0.1}>
            <div className="p-8 card rounded-theme shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center justify-center gap-2">
                  <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-foreground tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-accent">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}