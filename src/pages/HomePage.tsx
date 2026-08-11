import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTabbedAccordion from '@/components/sections/faq/FaqTabbedAccordion';
import FeaturesArrowCards from '@/components/sections/features/FeaturesArrowCards';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import TestimonialColumnMarqueeCards from '@/components/sections/testimonial/TestimonialColumnMarqueeCards';
import { CheckCircle, Leaf, ShieldCheck } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboard
      title="Your Lawn, Perfected — Reliable Mowing & Landscaping You Can Trust"
      description="Serving Annapolis area with dependable mowing, trimming, and landscape design. Free quotes, no contracts, satisfaction guaranteed."
      primaryButton={{
        text: "Get Free Quote",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Our Services",
        href: "#services",
      }}
      imageSrc="https://storage.googleapis.com/webild/users/user_3Dqy1UicZXpNU9n7wgfbn0bw4j0/uploaded-1786475461497-3sykpzju.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutFeaturesSplit
      tag="About Us"
      title="Local Professionals Dedicated to Your Yard"
      description="ER_landscaping.Co is a locally owned lawn care and landscaping company dedicated to giving homes and businesses yards they’re proud of. We show up on time, treat your property like our own, and back every job with a satisfaction guarantee."
      items={[
        {
          icon: CheckCircle,
          title: "On-Time Reliability",
          description: "We respect your schedule and provide prompt, reliable service.",
        },
        {
          icon: ShieldCheck,
          title: "Satisfaction Guaranteed",
          description: "If you are not happy, we will make it right.",
        },
        {
          icon: Leaf,
          title: "Detail-Oriented",
          description: "We treat every property with the same care as our own.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/professional-gardener-trimming-hedge-yard_342744-537.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesArrowCards
      tag="Our Services"
      title="Comprehensive Landscape Care"
      description="We offer a full range of lawn and garden maintenance services to keep your property looking its best year-round."
      items={[
        {
          title: "Lawn Mowing & Edging",
          tags: [
            "Maintenance",
            "Lawn Care",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/green-plant-growing-wall_1353-40.jpg",
        },
        {
          title: "Trimming & Pruning",
          tags: [
            "Hedges",
            "Shrubs",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/man-trimming-bough-brush-guy-works-backyard_1157-41446.jpg",
        },
        {
          title: "Seasonal Cleanup",
          tags: [
            "Leaves",
            "Debris",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-growing-plants_23-2148918495.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="why-us" data-section="why-us">
    <SectionErrorBoundary name="why-us">
          <MetricsSimpleCards
      tag="Why Choose Us"
      title="Experience & Commitment"
      description="Join countless happy Annapolis homeowners who trust us with their yard maintenance."
      metrics={[
        {
          value: "100%",
          description: "Satisfaction Guaranteed",
        },
        {
          value: "Free",
          description: "No-Obligation Estimates",
        },
        {
          value: "Flexible",
          description: "Scheduling Options",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialColumnMarqueeCards
      tag="Reviews"
      title="What Our Neighbors Say"
      description="Hear from satisfied homeowners in the Annapolis area."
      testimonials={[
        {
          name: "John D.",
          role: "Annapolis Resident",
          quote: "Reliable and professional. Best lawn service in town!",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-sushi-park-picnic-nature_169016-21845.jpg",
        },
        {
          name: "Sarah W.",
          role: "Local Business",
          quote: "Consistently great results on our landscaping.",
          imageSrc: "http://img.b2bpic.net/free-photo/mother-son-plating-together_23-2148943246.jpg",
        },
        {
          name: "Michael R.",
          role: "Homeowner",
          quote: "Showed up on time and the lawn looks fantastic.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-couple-decorating-home_23-2150633269.jpg",
        },
        {
          name: "Emily P.",
          role: "Repeat Client",
          quote: "Highly recommend for anyone wanting a beautiful yard.",
          imageSrc: "http://img.b2bpic.net/free-photo/women-working-greenhouse-with-flowerpots_1157-30888.jpg",
        },
        {
          name: "David L.",
          role: "Homeowner",
          quote: "Great communication and fair pricing for the area.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-gardener-woman-with-short-hair-apron-hat-holding-shovel-smiling-happy-positive_141793-102432.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTabbedAccordion
      tag="Support"
      title="Frequently Asked Questions"
      description="Got questions? We have the answers for you."
      categories={[
        {
          name: "General",
          items: [
            {
              question: "Do you offer free estimates?",
              answer: "Yes, we provide free, no-obligation quotes for all jobs.",
            },
            {
              question: "What areas do you serve?",
              answer: "We currently serve the Annapolis and surrounding areas.",
            },
          ],
        },
        {
          name: "Services",
          items: [
            {
              question: "Can I schedule weekly mowing?",
              answer: "Yes, we offer weekly, bi-weekly, or one-time lawn maintenance.",
            },
            {
              question: "What does seasonal cleanup cover?",
              answer: "It covers leaf removal, tree debris cleanup, and general yard tidying.",
            },
          ],
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Contact Us"
      text="Ready for a beautiful lawn? Let’s get you scheduled."
      primaryButton={{
        text: "Contact Us Today",
        href: "tel:555-555-5555",
      }}
      secondaryButton={{
        text: "Email for Quote",
        href: "mailto:info@erlandscaping.com",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
