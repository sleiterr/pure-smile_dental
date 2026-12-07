import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";

import {
  getHomePageData,
  getAboutSectionData,
  getClinicInfoData,
} from "@/sanity/fetchers";

// Fetch all non-paginated data in parallel

export default async function HomePage() {
  const [homePage, aboutSection, clinic] = await Promise.all([
    getHomePageData(),
    getAboutSectionData(),
    getClinicInfoData(),
  ]);

  return (
    <main>
      <Hero data={homePage} clinic={clinic} />
      <About data={aboutSection} />
    </main>
  );
}
