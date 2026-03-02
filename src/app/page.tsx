import SmoothScroll from "@/components/SmoothScroll";
import ScrollExperience from "@/components/ScrollExperience";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-black">
        <ScrollExperience />
      </main>
    </SmoothScroll>
  );
}
