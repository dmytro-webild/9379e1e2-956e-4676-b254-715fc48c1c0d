import React from 'react';
import AboutTestimonial from '@/components/sections/about/AboutTestimonial';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function AboutMeSection(): React.JSX.Element {
  return (
    <div data-webild-section="about-me" id="about-me" id="about-me" data-section="about-me">
      <SectionErrorBoundary name="about-me">
        <AboutTestimonial
          tag="About Me"
          quote="I travel the world turning photographs into stories."
          author="Bridgett Bowen"
          role="Photographer & Visual Storyteller"
          imageSrc="http://img.b2bpic.net/free-photo/young-woman-reading-bed_23-2147770189.jpg"
          textAnimation="slide-up"
        />
      </SectionErrorBoundary>
    </div>
  );
}