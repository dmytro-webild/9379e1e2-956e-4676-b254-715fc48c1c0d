import React from 'react';
import PricingHighlightedCards from '@/components/sections/pricing/PricingHighlightedCards';

export default function WebsiteBuildingSection() {
  return (
    <div data-webild-section="website-building" id="website-building">
      <PricingHighlightedCards
        tag="Website Building"
        title="Done-For-You Web Builds"
        description="Tailored website builds to represent your Airbnb property and drive direct bookings."
        plans={[
          {
            tag: "Basic Build",
            price: "$1,200",
            description: "A professional, high-converting website to establish your property's online presence.",
            features: [
              "Custom property website",
              "Mobile-responsive design",
              "Direct booking integration",
              "Basic SEO setup",
              "1-week turnaround"
            ],
            primaryButton: { text: "Inquire Now", href: "#contact" }
          },
          {
            tag: "Premium Build",
            price: "$6,000",
            description: "A comprehensive digital experience with advanced features and premium design.",
            highlight: "Best Value",
            features: [
              "Everything in Basic",
              "Custom branding & logo",
              "Advanced SEO & analytics",
              "Blog & local guide setup",
              "Priority support"
            ],
            primaryButton: { text: "Inquire Now", href: "#contact" }
          }
        ]}
        textAnimation="slide-up"
      />
    </div>
  );
}