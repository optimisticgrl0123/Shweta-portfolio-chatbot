import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      <ScrollyCanvas />
      <Experience />
      <Projects />
      <Education />
      <ChatBot />
      <footer className="py-12 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Shweta Singh.
      </footer>
    </main>
  );
}
