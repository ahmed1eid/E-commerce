import HeroSection from '@/components/hero-section';
import VideoSection from '@/components/video-section';
import ProductsSection from '@/components/products-section';
import CommunitySection from '@/components/community-section';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <HeroSection />
      <VideoSection />
      <ProductsSection />
      <CommunitySection />
      <Footer />
    </main>
  );
}