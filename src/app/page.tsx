import type { Metadata } from 'next';
import {
  HeroSection,
  FeaturedProperties,
  ValuePropositions,
  NeighborhoodGrid,
  ContactCTA,
} from '@/components/sections';
import { getFeaturedProperties } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Luxury Real Estate Marbella | Exclusive Properties Costa del Sol',
  description:
    'Discover exclusive luxury properties in Marbella. Premium villas, apartments, and penthouses in the Costa del Sol. Expert guidance from local specialists.',
};

export default function HomePage() {
  const featuredProperties = getFeaturedProperties();

  return (
    <>
      <HeroSection />
      <FeaturedProperties properties={featuredProperties} />
      <ValuePropositions />
      <NeighborhoodGrid />
      <ContactCTA />
    </>
  );
}
