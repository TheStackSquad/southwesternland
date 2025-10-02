// src/components/homepage/CardSection.js
'use client';

import { motion } from "framer-motion";
import { DollarSign, Briefcase, CreditCard, ArrowRight } from "lucide-react";
import cardAnimations from "@/animation/cardAnimate";

const FEATURE_CARDS = [
  {
    title: "Debit & Credit Cards",
    icon: CreditCard,
    description:
      "Enjoy cashback, contactless payments, and better control over your spending with our premium card options.",
    bgImage: "/img/home/card.webp", // Using your actual image
    buttonText: "View All Credit Cards",
    isPromo: true,
    gradient: "from-black/80 via-black/60 to-transparent",
    ctaVariant: "primary",
  },
  {
    title: "Personal Savings Account",
    icon: DollarSign,
    description:
      "Easy to open with no minimum balance required. Start saving today with competitive interest rates.",
    bgImage: "/img/home/personal.webp", // Using your actual image
    iconColor: "text-purple-600",
    buttonText: "Open Account",
    ctaVariant: "secondary",
    overlay: "bg-purple-900/20",
  },
  {
    title: "Business Banking",
    icon: Briefcase,
    description:
      "Boost your business with smart transfers, quick loans, and dedicated account management.",
    bgImage: "/img/home/business.webp", // Using your actual image
    iconColor: "text-blue-600",
    buttonText: "Learn More",
    ctaVariant: "secondary",
    overlay: "bg-blue-900/20",
  },
];

const Card = ({ data, index }) => {
  return (
    <motion.div
      variants={cardAnimations.card}
      whileHover="hover"
      whileTap="tap"
      className="group relative rounded-2xl shadow-lg h-96 overflow-hidden cursor-pointer"
      style={{
        backgroundImage: `url(${data.bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div
        className={`absolute inset-0 ${
          data.isPromo ? `bg-gradient-to-t ${data.gradient}` : data.overlay
        } group-hover:opacity-90 transition-opacity duration-300`}
      />

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-8">
        {data.isPromo ? (
          // Promo Card Layout
          <motion.div
            className="space-y-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h3
              variants={cardAnimations.text}
              className="font-header text-2xl md:text-3xl font-bold text-white leading-tight"
            >
              {data.title}
            </motion.h3>

            <motion.p
              variants={cardAnimations.text}
              className="font-body text-white/90 text-base md:text-lg leading-relaxed max-w-md"
            >
              {data.description}
            </motion.p>

            <motion.div variants={cardAnimations.button}>
              <motion.a
                href="#"
                whileHover="hover"
                whileTap="tap"
                variants={cardAnimations.button}
                className="inline-flex items-center justify-center w-full md:w-auto px-6 py-3 md:py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl text-base md:text-lg"
              >
                {data.buttonText}
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.a>
            </motion.div>
          </motion.div>
        ) : (
          // Standard Card Layout
          <motion.div
            className="space-y-4 text-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {/* Icon */}
            <motion.div
              variants={cardAnimations.text}
              className="flex justify-center"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-2xl bg-white/90 backdrop-blur-sm shadow-lg group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                <data.icon
                  size={32}
                  className={data.iconColor}
                  strokeWidth={1.5}
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.h3
              variants={cardAnimations.text}
              className="font-header text-2xl md:text-3xl font-bold text-white leading-tight"
            >
              {data.title}
            </motion.h3>

            <motion.p
              variants={cardAnimations.text}
              className="font-body text-white/90 text-base md:text-lg leading-relaxed px-2"
            >
              {data.description}
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={cardAnimations.button}>
              <motion.a
                href="#"
                whileHover="hover"
                whileTap="tap"
                variants={cardAnimations.button}
                className="inline-flex items-center justify-center w-full md:w-auto px-6 py-3 md:py-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 hover:border-white/50 transition-all duration-300 text-base md:text-lg group-hover:bg-white group-hover:text-gray-900"
              >
                {data.buttonText}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default function CardSection() {
  return (
    <section className="w-full bg-white py-16 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Text Block - Enhanced Layout */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8 md:gap-16 mb-16 md:mb-24 items-start"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={cardAnimations.container}
        >
          {/* Left Column - Emphasis Text */}
          <motion.div className="max-w-md" variants={cardAnimations.text}>
            <p className="font-body text-lg md:text-xl text-gray-600 leading-relaxed">
              SouthWestern Bank is the perfect banking partner for modern
              lifestyle.
            </p>
          </motion.div>

          {/* Right Column - Main Header & CTA */}
          <motion.div
            className="space-y-6 md:space-y-8"
            variants={cardAnimations.container}
          >
            <motion.h2
              variants={cardAnimations.text}
              className="font-header text-4xl md:text-6xl font-bold leading-tight md:leading-tight text-gray-900"
            >
              Banking Built Around You
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                Smart, Secure, Effortless
              </span>
            </motion.h2>

            <motion.p
              variants={cardAnimations.text}
              className="font-body text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl"
            >
              Safe, simple, and smart digital banking — all in one place.
              Experience the future of banking today.
            </motion.p>

            <motion.div variants={cardAnimations.button}>
              <motion.a
                href="#"
                whileHover="hover"
                whileTap="tap"
                variants={cardAnimations.button}
                className="inline-flex items-center font-body text-lg md:text-xl text-green-700 font-semibold hover:text-green-900 transition-colors duration-300 group"
              >
                View All Services
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={cardAnimations.container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {FEATURE_CARDS.map((card, index) => (
            <Card key={index} data={card} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
