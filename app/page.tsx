import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { siteContent } from "@/lib/content";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
      <footer className="py-12 text-center text-sm text-ink/60">
        © {new Date().getFullYear()} {siteContent.name.first}{" "}
        {siteContent.name.last} — {siteContent.footer}
        {" · "}
        <a
          href={siteContent.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-2 hover:text-ink hover:underline"
        >
          GitHub
        </a>
      </footer>
    </main>
  );
}
