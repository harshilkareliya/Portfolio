import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedBackground } from "@/components/portfolio/AnimatedBackground";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { LoadingScreen } from "@/components/portfolio/LoadingScreen";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Certificates } from "@/components/sections/Certificates";
import { GithubDashboard } from "@/components/sections/GithubDashboard";
import { Achievements } from "@/components/sections/Achievements";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HK — AI Engineer Portfolio" },
      {
        name: "description",
        content:
          "HK is an AI Engineer building production-grade ML, Deep Learning, and Generative AI applications with LLMs, RAG, and modern engineering practices.",
      },
      { property: "og:title", content: "HK — AI Engineer Portfolio" },
      {
        property: "og:description",
        content:
          "Portfolio of HK — AI Engineer specialized in LLMs, RAG, NLP, and Computer Vision.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <AnimatedBackground />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        {/* <GithubDashboard /> */}
        {/* <Achievements /> */}
        {/* <Testimonials /> */}
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
