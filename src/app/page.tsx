import { LangProvider } from "@/components/LangProvider";
import { BookingProvider } from "@/components/BookingContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutVideo from "@/components/AboutVideo";
import Chambers from "@/components/Chambers";
import Telemedicine from "@/components/Telemedicine";
import BookingWizard from "@/components/BookingWizard";
import { Faq, FloatingCall, Footer, Reviews, Videos } from "@/components/Sections";
import RecentPosts from "@/components/RecentPosts";
import { getPosts, toCard } from "@/lib/blog";
import { getTelemedicineCount } from "@/lib/stats";

// Rebuild the page at most every hour so the schedule dates and counter stay fresh.
export const revalidate = 3600;

export default async function HomePage() {
  const [servedCount, posts] = await Promise.all([
    getTelemedicineCount(),
    getPosts(8).catch((e: Error) => {
      console.error("[home] recent posts failed:", e.message);
      return [];
    }),
  ]);

  return (
    <LangProvider>
      <BookingProvider>
        <Header />
        <main>
          <Hero />
          <AboutVideo />
          <Chambers />
          <Telemedicine servedCount={servedCount} />
          <BookingWizard />
          <Videos />
          <RecentPosts posts={posts.map(toCard)} />
          <Reviews />
          <Faq />
        </main>
        <Footer />
        <FloatingCall />
      </BookingProvider>
    </LangProvider>
  );
}
