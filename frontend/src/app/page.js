//frontend/src/app/page.js

import Hero from '@/components/homepage/hero';
import CardSection from '@/components/homepage/cardSection';
import Footer from '@/components/homepage/footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      
      {/* Hero Section */}
      <Hero />
      
      {/* Card/Features Section */}
      <CardSection />
      
      {/* Footer / Final CTA Section */}
      <Footer />
      
    </main>
  );
}
