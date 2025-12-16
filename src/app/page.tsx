import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <Hero />
        {/* Other sections will be added here */}
      </main>
    </div>
  );
}
