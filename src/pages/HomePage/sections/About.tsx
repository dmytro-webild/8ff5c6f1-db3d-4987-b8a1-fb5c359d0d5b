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
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center text-balance"
            />

            <TextAnimation
              text="At ER Landscaping, we blend architectural precision with natural beauty to design and build luxury outdoor sanctuaries that elevate your property and lifestyle."
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="text-base sm:text-lg text-center text-balance text-accent mt-2 max-w-2xl"
            />

            <div className="flex flex-wrap justify-center gap-4 mt-4 md:mt-6">
              <Button
                text="Explore Our Services"
                href="#services"
                variant="primary"
              />
              <Button
                text="Get Free Quote"
                href="#contact"
                variant="secondary"
              />
            </div>
          </div>

          {/* Split Content Block */}
          <ScrollReveal variant="slide-up">
            <div className="flex flex-col lg:flex-row lg:items-stretch gap-8">
              {/* Left Column: Feature Cards */}
              <div className="flex flex-col justify-between gap-6 p-6 w-full lg:w-5/12 card rounded-theme shadow-lg">
                {features.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center shrink-0 size-12 primary-button rounded-theme shadow-md">
                          <Icon className="size-6 text-primary-cta-text" strokeWidth={1.75} />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-base text-accent leading-relaxed mt-1">
                        {item.description}
                      </p>
                      {index < features.length - 1 && (
                        <div className="mt-4 border-b border-accent/20" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Media Container */}
              <div className="w-full lg:w-7/12 h-[350px] sm:h-[420px] lg:h-[480px] card rounded-theme overflow-hidden shadow-lg relative">
                <ImageOrVideo
                  imageSrc="https://storage.googleapis.com/webild/users/user_3Dqy1UicZXpNU9n7wgfbn0bw4j0/uploaded-1786475461497-3sykpzju.jpg?_wi=1"
                  className="absolute inset-0 w-full h-full object-cover rounded-theme"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Stat Banner */}
          <ScrollReveal variant="slide-up" delay={0.1}>
            <div className="p-6 card rounded-theme shadow-lg grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center justify-center gap-1">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-accent">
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