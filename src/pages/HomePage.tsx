import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesMediaCards from '@/components/sections/features/FeaturesMediaCards';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import PricingHighlightedCards from '@/components/sections/pricing/PricingHighlightedCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboard
      title="Every Stay Has a Story Worth Telling."
      description="Professional photography and visual storytelling that helps your vacation rental book more guests."
      primaryButton={{
        text: "Inquire About Your Property",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Collections",
        href: "#services",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/cozy-fireplace-cabin-with-mountain-view_23-2151976287.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="story-intro" data-section="story-intro">
    <SectionErrorBoundary name="story-intro">
          <AboutFeaturesSplit
      tag="Our Philosophy"
      title="Every Stay Has a Story Worth Telling."
      description="Beautiful photography shows your property. Powerful storytelling helps guests imagine themselves there. At Stay & Story, every image is intentionally crafted to capture not only the space, but the feeling of slowing down, settling in, and creating memorable experiences. Whether you're updating your Airbnb listing or building a boutique hospitality brand, we create imagery that inspires confidence, connection, and more bookings."
      imageSrc="http://img.b2bpic.net/free-photo/fashion-portrait-stylish-woman-professional-model-classic-hat-black-body-suit_343596-1787.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <PricingHighlightedCards
      tag="Collections"
      title="Choose Your Collection"
      description="Premium visual storytelling packages tailored to your property's unique narrative."
      plans={[
        {
          tag: "Essential",
          price: "$650",
          description: "Professional visual content designed to highlight the beauty, design, and amenities of your vacation rental. Perfect for listing refreshes.",
          features: [
            "25 edited images",
            "Interior & Exterior photography",
            "Detail & Amenity shots",
            "5-10 vertical video clips",
            "Commercial license",
            "5-day delivery",
          ],
          primaryButton: {
            text: "Book This Collection",
            href: "#contact",
          },
        },
        {
          tag: "Signature",
          price: "$1,250",
          description: "Go beyond showcasing—create an emotional connection. Editorial lifestyle imagery allows future guests to envision the experience.",
          features: [
            "60 edited images",
            "Interior & Exterior photography",
            "Editorial lifestyle (model included)",
            "Cinematic lifestyle videos",
            "Commercial license",
            "72-hour delivery",
          ],
          highlight: "Most Popular",
          primaryButton: {
            text: "Book This Collection",
            href: "#contact",
          },
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="comparison" data-section="comparison">
    <SectionErrorBoundary name="comparison">
          <FeaturesMediaCards
      tag="Which is Right for You?"
      title="Comparison of Our Offerings"
      description="Select the perfect narrative depth for your property."
      items={[
        {
          title: "Property Focus",
          description: "Professional documentation of every room and feature.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-reading-bed_23-2147770189.jpg",
        },
        {
          title: "Editorial Storytelling",
          description: "Lifestyle photography featuring models to build a complete atmosphere.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-with-transgender-scar_23-2149488850.jpg",
        },
        {
          title: "Cinematic Content",
          description: "High-end motion captures to drive more direct bookings.",
          imageSrc: "http://img.b2bpic.net/free-photo/mix-raced-couple-travelers-impressed-with-old-city_1262-20281.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="gallery" data-section="gallery">
    <SectionErrorBoundary name="gallery">
          <FeaturesRevealCardsBento
      tag="Recent Work"
      title="A Curated Portfolio"
      description="Explore the visual stories we have captured for hosts across the country."
      items={[
        {
          title: "Detail",
          description: "Artisan interior finishings captured at golden hour.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-eco-cosmetics-concept_23-2148778668.jpg",
        },
        {
          title: "Kitchen",
          description: "Warm, inviting kitchen spaces designed for guests.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/people-relaxing-countryside_23-2151335862.jpg",
        },
        {
          title: "Bedroom",
          description: "Sophisticated master bedroom styling.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/white-wedding-venue-with-swimming-pool_637285-5697.jpg",
        },
        {
          title: "Patio",
          description: "Outdoor living spaces that inspire serenity.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-happy-friends-outside_23-2149410424.jpg",
        },
        {
          title: "Texture",
          description: "Close-up of high-end design textures.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/frame-opened-door-nature-background_53876-97151.jpg",
        },
        {
          title: "Vista",
          description: "Broad expansive views of property setting.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/clean-bathtub-ready-selfcare-ritual_23-2149186856.jpg",
        },
        {
          title: "Atmosphere",
          description: "Intentional light and shadow in interior design.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-white-cloth-fabric_23-2148827140.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialTrustCard
      quote="Stay & Story completely transformed how guests perceive our boutique cabin. The bookings have increased significantly and the editorial shots just feel so authentic."
      rating={5}
      author="Elena R., Boutique Cabin Owner"
      avatars={[
        {
          name: "Elena",
          imageSrc: "http://img.b2bpic.net/free-photo/headshot-beautiful-girl-with-dark-wavy-hair-wearing-bandana-stylish-denim-shirt-smiling-broadly-demonstrating-white-even-teeth-relaxing-indoors-posing-against-white-wall_176420-10593.jpg",
        },
        {
          name: "Mark",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-businesswoman_23-2148012909.jpg",
        },
        {
          name: "Sarah",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-smiling-filming-with-her-camera_23-2148258842.jpg",
        },
        {
          name: "James",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-blonde-young-woman-sitting-caf-talking-mobile-phone_23-2147974640.jpg",
        },
        {
          name: "Anna",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-beautiful-young-woman_23-2147876775.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Information"
      title="Questions, Answered"
      description="Everything you need to know about working with our photography studio."
      items={[
        {
          question: "What is the turnaround time?",
          answer: "Our Essential collection is delivered in 5 days, while our Signature Collection is prioritized for 72-hour delivery.",
        },
        {
          question: "What's included in each collection?",
          answer: "The Essential collection focuses on photography and short clips; the Signature collection includes editorial lifestyle content with models.",
        },
        {
          question: "Do you travel for shoots?",
          answer: "We are available for travel to boutique hotels and luxury vacation rentals nationwide. Travel fees may apply.",
        },
        {
          question: "How do I receive my content?",
          answer: "All images and videos are delivered via a high-speed digital gallery for easy download and listing integration.",
        },
        {
          question: "What are the usage rights?",
          answer: "You receive a full commercial marketing license to use the content across your listings, website, and social media platforms.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Inquire"
      text="Ready to Elevate Your Listing? Whether you need a professional visual refresh or a complete editorial storytelling experience, Stay & Story creates imagery that helps your property stand out."
      primaryButton={{
        text: "Inquire About Your Property",
        href: "mailto:hello@stayandstory.com",
      }}
      secondaryButton={{
        text: "View Instagram",
        href: "https://instagram.com",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
