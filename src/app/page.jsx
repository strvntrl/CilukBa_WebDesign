import { TopNav } from "@/components/layout/TopNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/landing/Hero";
import { Marquee, HowItWorks, Gallery, Audience } from "@/components/landing/Sections";
import { Faq, CtaBanner } from "@/components/landing/Closing";
import { getSessionUser } from "@/lib/session-user";

export const metadata = {
  title: "CilukBa — Looking Back, Celebrating the Past",
};

export default async function LandingPage() {
  const user = await getSessionUser();

  return (
    <main className="relative">
      <TopNav />
      <Hero user={user} />
      <Marquee />
      <HowItWorks />
      <Gallery />
      <Audience />
      <Faq />
      <CtaBanner />
      <SiteFooter />
    </main>
  );
}
