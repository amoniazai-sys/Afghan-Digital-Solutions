import PortfolioGrid from '@/components/portfolio/PortfolioGrid';

export const metadata = {
  title: 'Portfolio | Afghan Design & Digital Services',
  description: 'Explore our featured digital projects and case studies showcasing our expertise in web development, design, and digital solutions.',
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-dark-bg pt-24">
      <PortfolioGrid />
    </div>
  );
}
