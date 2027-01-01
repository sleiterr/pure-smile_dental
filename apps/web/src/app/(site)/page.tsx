import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Services from "@/components/Services/Services";
import WhyChooseUs from "@/components/why-choose-us/WhyChooseUs";
import Team from "@/components/Team/Team";
import OptionsDentalCare from "@/components/DentalCareOptions/DentalCareOptions";
import Feedbacks from "@/components/Feedbacks/Feedbacks";

import {
  getHomePageData,
  getAboutSectionData,
  getClinicInfoData,
  getServicesData,
  getServicesSectionData,
  getEmergencySectionData,
  getWhyChooseUsSectionData,
  getTeamSectionData,
  getTeamListData,
  getDentalCareOptionsData,
  getDentalAnxietyBannerData,
  getFeedbacksSectionData,
} from "@/sanity/fetchers";

type HomePageProps = {
  searchParams?: Promise<{
    servicesPage?: string;
    teamPage?: string;
    feedbacksPage?: string;
  }>;
};

// Page size for services and team sections
const PAGE_SIZE = 3;
const TEAM_PAGE_SIZE = 3;
const FEEDBACKS_PAGE_SIZE = 3;

// Helper function to convert search params to valid page numbers
const toValidPage = (value?: string) => {
  const n = Number(value ?? 1);
  return Number.isSafeInteger(n) && n >= 1 ? n : 1;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  // Params use for pagination of services and team sections
  const params = await searchParams;
  // Convert search params to valid page numbers for services and team sections
  const servicesPage = toValidPage(params?.servicesPage);
  // Convert search params to valid page numbers for team section
  const teamPage = toValidPage(params?.teamPage);
  // Convert search params to valid page numbers for feedbacks section
  const feedbacksPage = toValidPage(params?.feedbacksPage);

  const [
    homePage,
    aboutSection,
    clinic,
    services,
    servicesSection,
    emergencySection,
    whyChooseUsSection,
    teamSection,
    teamList,
    dentalCareOptionsData,
    dentalAnxietyBannerData,
    feedbacksSectionData,
  ] = await Promise.all([
    getHomePageData(),
    getAboutSectionData(),
    getClinicInfoData(),
    getServicesData(servicesPage, PAGE_SIZE),
    getServicesSectionData(),
    getEmergencySectionData(),
    getWhyChooseUsSectionData(),
    getTeamSectionData(),
    getTeamListData(teamPage, TEAM_PAGE_SIZE),
    getDentalCareOptionsData(),
    getDentalAnxietyBannerData(),
    getFeedbacksSectionData(feedbacksPage, FEEDBACKS_PAGE_SIZE),
  ]);

  return (
    <main>
      <Hero data={homePage} clinic={clinic} />
      <About data={aboutSection} />
      <Services
        data={services}
        section={servicesSection}
        emergencySection={emergencySection}
        callLabel={homePage?.heroPhone}
      />
      <WhyChooseUs data={whyChooseUsSection} />
      <Team data={teamSection} teamList={teamList} />
      <OptionsDentalCare
        data={dentalCareOptionsData}
        dentalAnxietyBanner={dentalAnxietyBannerData}
      />
      <Feedbacks data={feedbacksSectionData} />
    </main>
  );
}
