import { MarksheetStudio } from "@/components/MarksheetStudio";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <MarksheetStudio />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
