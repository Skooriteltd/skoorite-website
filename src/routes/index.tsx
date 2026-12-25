import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home/home-page";
import { pageMeta } from "@/lib/seo";

const description =
  "Skoorite in Lagos helps organisations automate routine work, apply AI to defined tasks and build software. Explore our services and products.";

export const Route = createFileRoute("/")({
  head: () => pageMeta("Skoorite — automation, AI and custom software in Lagos", description, "/"),
  component: HomePage,
});
