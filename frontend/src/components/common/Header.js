// src/components/common/Header.jsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useDropdown } from "@/utils/hooks/useDropdown";
// Import the new sub-components
import DesktopNav from "./nav/desktopNav";
import MobileMenu from "./nav/mobileMenu";

const navItems = [
  {
    path: "/features",
    label: "Features",
    dropdown: [
      {
        id: "overview",
        label: "Overview",
        icon: "👤",
        path: "/about#overview",
      },
      {
        id: "biography",
        label: "Biography",
        icon: "📖",
        path: "/about#biography",
      },
      {
        id: "leadership",
        label: "Leadership Team",
        icon: "👥",
        path: "/about#leadership",
      },
      {
        id: "structure",
        label: "Office Structure",
        icon: "🏛️",
        path: "/about#structure",
      },
      {
        id: "achievements",
        label: "Achievements",
        icon: "🏆",
        path: "/about#achievements",
      },
    ],
  },
  { path: "/credit-card", label: "Credit Card" },
  { path: "/check-savings", label: "Check & Savings" },
  {
    path: "/benefit-savings",
    label: "Benefit & Savings",
    dropdown: [
      {
        id: "personal",
        label: "Personal Account",
        icon: "🏛️",
        path: "/account/personal",
      },
      {
        id: "business",
        label: "Business Account",
        icon: "🏢",
        path: "/account/business",
      },
    ],
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Separate dropdown states for each dropdown
  const [featuresDropdownRef, isFeaturesOpen, toggleFeatures, closeFeatures] =
    useDropdown();
  const [benefitDropdownRef, isBenefitOpen, toggleBenefit, closeBenefit] =
    useDropdown();

  // Mobile dropdown states
  const [, isMobileFeaturesOpen, toggleMobileFeatures, closeMobileFeatures] =
    useDropdown();
  const [, isMobileBenefitOpen, toggleMobileBenefit, closeMobileBenefit] =
    useDropdown();

  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
        closeMobileFeatures();
        closeMobileBenefit();
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen, closeMobileFeatures, closeMobileBenefit]);

  useEffect(() => {
    if (!menuOpen) {
      closeMobileFeatures();
      closeMobileBenefit();
    }
  }, [menuOpen, closeMobileFeatures, closeMobileBenefit]);

  const handleMenuToggle = () => {
    const newMenuOpen = !menuOpen;
    setMenuOpen(newMenuOpen);

    if (!newMenuOpen) {
      closeMobileFeatures();
      closeMobileBenefit();
      closeFeatures();
      closeBenefit();
    }
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="group flex-shrink-0">
            <motion.div
              className="text-lg font-display font-bold text-gray-900 transition-all duration-300 group-hover:text-primary group-hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              SouthWestern Bank
            </motion.div>
          </Link>

          {/* Desktop: Nav - Now takes full available width */}
          <div className="hidden lg:flex flex-1 justify-center">
            <DesktopNav
              navItems={navItems}
              isFeaturesOpen={isFeaturesOpen}
              toggleFeatures={toggleFeatures}
              closeFeatures={closeFeatures}
              featuresDropdownRef={featuresDropdownRef}
              isBenefitOpen={isBenefitOpen}
              toggleBenefit={toggleBenefit}
              closeBenefit={closeBenefit}
              benefitDropdownRef={benefitDropdownRef}
            />
          </div>

          {/* Desktop: Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
            <Link href="/account/login">
              <motion.button
                className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Login
              </motion.button>
            </Link>
            <Link href="/account/signup">
              <motion.button
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <motion.button
              ref={menuButtonRef}
              onClick={handleMenuToggle}
              aria-label="Toggle Menu"
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-300"
            >
              <motion.div
                animate={{ rotate: menuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div ref={menuRef}>
        <MobileMenu
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          navItems={navItems}
          isFeaturesOpen={isMobileFeaturesOpen}
          toggleFeatures={toggleMobileFeatures}
          closeFeatures={closeMobileFeatures}
          isBenefitOpen={isMobileBenefitOpen}
          toggleBenefit={toggleMobileBenefit}
          closeBenefit={closeMobileBenefit}
        />
      </div>
    </header>
  );
}
