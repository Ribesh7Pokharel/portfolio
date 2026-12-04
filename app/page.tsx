import { Suspense } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects, { ProjectsSkeleton } from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { getReposSafe } from "@/lib/github";

async function ChatWithRepos() {
  const repos = await getReposSafe();
  return <ChatWidget repos={repos} />;
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Suspense fallback={<ProjectsSkeleton />}>
          <Projects />
        </Suspense>
        <Education />
        <Contact />
      </main>
      <Footer />
      <Suspense fallback={<ChatWidget repos={[]} />}>
        <ChatWithRepos />
      </Suspense>
    </>
  );
}
