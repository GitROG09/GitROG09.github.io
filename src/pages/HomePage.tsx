import { SelectedWork } from "../components/SelectedWork";
import { PortfolioSections } from "../components/PortfolioSections";
import { WorkspaceHero } from "../components/WorkspaceHero";

export function HomePage({ theme }: { theme: "dark" | "light" }) {
  return (
    <>
    <WorkspaceHero theme={theme} />
    <SelectedWork />
    <PortfolioSections />
    </>
  );
}
