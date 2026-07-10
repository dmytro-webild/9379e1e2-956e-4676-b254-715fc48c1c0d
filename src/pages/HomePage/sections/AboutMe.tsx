import React from 'react';
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import TextAnimation from "@/components/ui/TextAnimation";

export default function AboutMeSection() {
  return (
    <section aria-label="About Me" className="bg-background">
      <div className="w-content-width mx-auto flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2">
          <ImageOrVideo 
            imageSrc=""
            className="w-full h-auto rounded-lg object-cover aspect-square"
          />
        </div>
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <TextAnimation
            text="I'm Bridgett Bowe"
            variant="slide-up"
            gradientText={false}
            tag="h2"
            className="text-4xl md:text-5xl font-bold text-foreground"
          />
        </div>
      </div>
    </section>
  );
}