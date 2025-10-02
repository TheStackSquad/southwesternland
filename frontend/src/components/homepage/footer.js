//src / components / homepage / footer.js;

import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Footer Content - Two Columns */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Small Text */}
          <div className="max-w-md">
            <p className="font-body text-lg text-gray-600">
              Your bank, powered by smart digital tools.
            </p>
          </div>

          {/* Right Column - Large Header & CTA */}
          <div className="space-y-6">
            <h2 className="font-header text-4xl md:text-5xl font-bold leading-tight text-gray-900">
              Save time. Stay updated. Do it all with powerful tools for free.
            </h2>
            <p className="font-body text-lg text-gray-600">
              Safe, simple, and smart digital banking, all in one place.
            </p>
            <a
              href="#"
              className="font-body inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-green-700 hover:bg-green-800 transition duration-300"
            >
              Explore Tools <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Simple Copyright/Bottom Bar - Not in blueprint, but good practice */}
        <div className="pt-16 border-t border-gray-100 mt-16 text-center text-gray-400 font-body text-sm">
          &copy; {new Date().getFullYear()} NexGen Digital Banking. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
