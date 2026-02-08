import Footer from "@/components/Footer";
import Preisrechner from "@/components/preisrechner/Preisrechner";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col pb-16 lg:pb-0">
      <main className="flex-1 py-10">
        <Preisrechner />
      </main>
      <Footer />
    </div>
  );
}
