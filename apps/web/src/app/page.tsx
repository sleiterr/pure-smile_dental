import Hero from "@/components/Hero/Hero";

import { getHomePageData } from "@/sanity/fetchers";

// Fetch all non-paginated data in parallel
const [homePage] = await Promise.all([getHomePageData()]);

export default async function HomePage() {
  return (
    <main>
      <Hero data={homePage} />
    </main>
  );
}
