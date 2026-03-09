import LandingNav from "./_components/landing/LandingNav";
import HeroSection from "./_components/landing/HeroSection";
import FormPreview from "./_components/landing/FormPreview";
import UploadDemo from "./_components/landing/UploadDemo";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNav />

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <HeroSection />

        <div className="overflow-hidden rounded-xl border border-black/5 bg-background shadow-sm">
          <div className="grid md:grid-cols-2">
            <FormPreview />
            <UploadDemo />
          </div>
        </div>
      </section>
    </div>
  );
}
