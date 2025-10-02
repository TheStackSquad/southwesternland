//src / components / homepage / Hero.js;

import Image from "next/image";

// Path to the image of the man holding the phone, used as the background/main image component.
const HERO_IMAGE_PATH = "/img/home/hero.webp";

export default function Hero() {
  return (
    // The main container with a vibrant blue-green gradient base.
    <section
      className="relative overflow-hidden
     pb-20 md:pb-32 min-h-[700px] flex items-center bg-gradient-to-br from-emerald-600 to-cyan-500"
    >
      {/* Background Image / Layering */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE_PATH}
          alt="Elderly man smiling while holding a smartphone"
          fill
          priority
          className="opacity-90 object-cover **object-top**"
        />
        {/* Dark overlay gradient to ensure text contrast on the left side */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-800/80 to-transparent"></div>
      </div>

      {/* Content Container (Text & CTA) */}
      <div className="container mx-auto px-4 z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Column: Text and CTAs */}
          <div className="space-y-6 max-w-lg pt-16 pb-16">
            <h1 className="text-5xl md:text-7xl font-header font-bold leading-tight text-white drop-shadow-lg">
              Take Control of Your Money.
            </h1>
            <p className="text-xl font-body text-white/90 drop-shadow-md">
              Safe, simple, and smart digital banking all in one place.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <a
                href="#"
                className="font-body inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-md text-white bg-green-700 hover:bg-green-800 transition duration-300"
              >
                Open an Account
              </a>
              <a
                href="#"
                className="font-body inline-flex items-center justify-center px-8 py-3 border border-white text-base font-medium rounded-full text-white bg-transparent hover:bg-white/10 transition duration-300"
              >
                Explore Cards
              </a>
            </div>
          </div>

          {/* Right Column: Image is handled by the background layer above */}
          <div className="hidden lg:block">
            {/* This column is visually occupied by the background image but maintains grid structure */}
          </div>
        </div>
      </div>
    </section>
  );
}
