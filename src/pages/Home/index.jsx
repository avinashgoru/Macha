import Hero from '../../sections/home/Hero/Hero';
import BestSellers from '../../sections/home/BestSellers/BestSellers';
import BrandBanner from '../../sections/home/BrandBanner/BrandBanner';
import Information from '../../sections/home/Information/Information';
import SEO from '../../components/common/SEO/SEO';
import { config } from '../../config';

export default function Home({ favorites = [], onToggleFavorite }) {
  return (
    <>
      <SEO 
        title="MACHÁ — The Pure Essence of Matcha"
        description="Experience the finest ceremonial grade matcha, sourced directly from Uji, Japan. Crafted with intention, served with elegance."
        schema={{
          "@context": "https://schema.org",
          "@type": "CafeOrCoffeeShop",
          "name": "MACHÁ",
          "description": "Premium Ceremonial Grade Matcha",
          "url": config.siteUrl
        }}
      />
      <Hero />
      <BestSellers favorites={favorites} onToggleFavorite={onToggleFavorite} />
      <BrandBanner />
      <Information />
    </>
  );
}
