import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Services from "@/components/Services/Services";

import {
  getHomePageData,
  getAboutSectionData,
  getClinicInfoData,
  getServicesData,
  getServicesSectionData,
} from "@/sanity/fetchers";

type HomePageProps = {
  searchParams?: Promise<{
    servicesPage?: string;
  }>;
};

const PAGE_SIZE = 3;

const toValidPage = (value?: string) => {
  const n = Number(value ?? 1);
  return Number.isSafeInteger(n) && n >= 1 ? n : 1;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const page = toValidPage(params?.servicesPage);

  const [homePage, aboutSection, clinic, services, servicesSection] =
    await Promise.all([
      getHomePageData(),
      getAboutSectionData(),
      getClinicInfoData(),
      getServicesData(page, PAGE_SIZE),
      getServicesSectionData(),
    ]);

  return (
    <main>
      <Hero data={homePage} clinic={clinic} />
      <About data={aboutSection} />
      <pre className="bg-black p-2 text-xs text-white">
        {JSON.stringify(
          {
            total: services.total,
            totalPages: services.totalPages,
            itemsLength: services.items.length,
            page,
            slugs: services.items.map((i) => i.slug),
          },
          null,
          2,
        )}
      </pre>
      <Services data={services} section={servicesSection} />
    </main>
  );
}
