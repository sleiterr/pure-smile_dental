import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Services from "@/components/Services/Services";
import WhyChooseUs from "@/components/why-choose-us/WhyChooseUs";
import Team from "@/components/Team/Team";

import {
  getHomePageData,
  getAboutSectionData,
  getClinicInfoData,
  getServicesData,
  getServicesSectionData,
  getEmergencySectionData,
  getWhyChooseUsSectionData,
  getTeamSectionData,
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

  const [
    homePage,
    aboutSection,
    clinic,
    services,
    servicesSection,
    emergencySection,
    whyChooseUsSection,
    teamSection,
  ] = await Promise.all([
    getHomePageData(),
    getAboutSectionData(),
    getClinicInfoData(),
    getServicesData(page, PAGE_SIZE),
    getServicesSectionData(),
    getEmergencySectionData(),
    getWhyChooseUsSectionData(),
    getTeamSectionData(),
  ]);

  return (
    <main>
      <Hero data={homePage} clinic={clinic} />
      <About data={aboutSection} />
      <Services
        data={services}
        section={servicesSection}
        emergencySection={emergencySection}
        callLable={homePage?.heroPhone}
      />
      <WhyChooseUs data={whyChooseUsSection} />
      <Team data={teamSection} />
    </main>
  );
}
