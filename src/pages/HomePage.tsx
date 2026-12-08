import { SelectedWork } from "../components/SelectedWork";
import { PortfolioSections } from "../components/PortfolioSections";
import { Hero } from "../components/Hero";

export function HomePage() {
  return (
    <div className="route-transition">
    <Hero />
    <SelectedWork />
    <PortfolioSections />
    </div>
  );
}
