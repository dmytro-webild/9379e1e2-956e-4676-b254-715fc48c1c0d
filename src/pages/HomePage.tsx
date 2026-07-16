// AUTO-GENERATED shell by per-section-migrate.
// Section bodies live in the sibling sections/ folder (one file per section).
// Edit those section files directly. Non-block content (wrappers,
// non-inlinable sections) is preserved inline; extracted section blocks
// become component refs.

import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import StoryIntroSection from './HomePage/sections/StoryIntro';
import ServicesSection from './HomePage/sections/Services';
import ComparisonSection from './HomePage/sections/Comparison';
import GallerySection from './HomePage/sections/Gallery';
import FaqSection from './HomePage/sections/Faq';
import ContactSection from './HomePage/sections/Contact';


import WebsiteBuildingSection from './HomePage/sections/WebsiteBuilding';export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />
      <StoryIntroSection />
      <ServicesSection />
      <WebsiteBuildingSection />
      <ComparisonSection />
      <GallerySection />
      <FaqSection />
      <ContactSection />
    </>
  );
}