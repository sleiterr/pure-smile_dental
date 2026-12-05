import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";

import { getHomePageData, getAboutSectionData } from "@/sanity/fetchers";

// Fetch all non-paginated data in parallel

export default async function HomePage() {
  const [homePage, aboutSection] = await Promise.all([
    getHomePageData(),
    getAboutSectionData(),
  ]);

  return (
    <main>
      <Hero data={homePage} />
      <About data={aboutSection} />
    </main>
  );
}
