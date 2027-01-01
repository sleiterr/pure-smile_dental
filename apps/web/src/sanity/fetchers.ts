import { sanityFetch } from "@/sanity/live";

import {
  HOME_PAGE_QUERY,
  ABOUT_SECTION_QUERY,
  CLINIC_INFO_QUERY,
  SERVICE_BY_SLUG_QUERY,
  SERVICES_LIST_QUERY,
  SERVICES_SECTION_QUERY,
  EMERGENCY_BANNER_QUERY,
  WHY_CHOOSE_US_QUERY,
  TEAM_SECTION_QUERY,
  TEAM_MEMBER_BY_SLUG_QUERY,
  TEAM_LIST_QUERY,
  DENTAL_CARE_OPTIONS_QUERY,
  DENTAL_ANXIETY_BANNER_QUERY,
  FEEDBACKS_SECTION_QUERY,
} from "@/sanity/queries";
import type {
  HOME_PAGE_QUERY_RESULT,
  ABOUT_SECTION_QUERY_RESULT,
  CLINIC_INFO_QUERY_RESULT,
  SERVICE_BY_SLUG_QUERY_RESULT,
  SERVICES_LIST_QUERY_RESULT,
  SERVICES_SECTION_QUERY_RESULT,
  EMERGENCY_BANNER_QUERY_RESULT,
  WHY_CHOOSE_US_QUERY_RESULT,
  TEAM_SECTION_QUERY_RESULT,
  TEAM_MEMBER_BY_SLUG_QUERY_RESULT,
  DENTAL_ANXIETY_BANNER_QUERY_RESULT,
} from "@/sanity/types";

//! Fetchers for Hero Section
export async function getHomePageData() {
  const { data: homePageData } = await sanityFetch({
    query: HOME_PAGE_QUERY,
  });
  return homePageData as HOME_PAGE_QUERY_RESULT;
}

//! Fetchers for About Section
export async function getAboutSectionData() {
  const { data: aboutSectionData } = await sanityFetch({
    query: ABOUT_SECTION_QUERY,
  });
  return aboutSectionData as ABOUT_SECTION_QUERY_RESULT;
}

//! Fetchers for Clinic Info, widget and Contact Section
export async function getClinicInfoData() {
  const { data: clinicInfoData } = await sanityFetch({
    query: CLINIC_INFO_QUERY,
  });
  return clinicInfoData as CLINIC_INFO_QUERY_RESULT;
}

//! Fetchers for Services Section
export async function getServicesSectionData() {
  const { data: servicesSectionData } = await sanityFetch({
    query: SERVICES_SECTION_QUERY,
  });
  return servicesSectionData as SERVICES_SECTION_QUERY_RESULT;
}

//! Fetchers for Service by Slug
export async function getServiceBySlugData(slug: string) {
  const { data: serviceData } = await sanityFetch({
    query: SERVICE_BY_SLUG_QUERY,
    params: { slug },
  });
  return serviceData as SERVICE_BY_SLUG_QUERY_RESULT;
}

//! Fetchers for Services List
//?   Use slice() for return only the feedback items for the current page.
export async function getServicesData(page = 1, pageSize = 3) {
  const { data } = await sanityFetch({
    query: SERVICES_LIST_QUERY,
  });

  const { items, total } = data as SERVICES_LIST_QUERY_RESULT;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total,
    totalPages,
    currentPage,
  };
}

//! Fetchers for Emergency Banner Section
export async function getEmergencySectionData() {
  const { data: emergencySectionData } = await sanityFetch({
    query: EMERGENCY_BANNER_QUERY,
  });
  return emergencySectionData as EMERGENCY_BANNER_QUERY_RESULT;
}

//! Fetchers for Why Choose Us Section
export async function getWhyChooseUsSectionData() {
  const { data: whyChooseSectionUsData } = await sanityFetch({
    query: WHY_CHOOSE_US_QUERY,
  });
  return whyChooseSectionUsData as WHY_CHOOSE_US_QUERY_RESULT;
}

//! Fetchers for Team Section
export async function getTeamSectionData() {
  const { data: teamSectionData } = await sanityFetch({
    query: TEAM_SECTION_QUERY,
  });
  return teamSectionData as TEAM_SECTION_QUERY_RESULT;
}

//! Fetchers for Team Member by Slug
export async function getTeamMemberBySlugData(slug: string) {
  const { data: teamData } = await sanityFetch({
    query: TEAM_MEMBER_BY_SLUG_QUERY,
    params: { slug },
  });
  return teamData as TEAM_MEMBER_BY_SLUG_QUERY_RESULT;
}

//! Fetchers for Team List
export async function getTeamListData(page = 1, pageSize = 6) {
  const { data: items } = await sanityFetch({
    query: TEAM_LIST_QUERY,
  });

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total,
    totalPages,
    currentPage,
  };
}

//! Fetchers for Dental Care Options Section
export async function getDentalCareOptionsData() {
  const { data: dentalCareOptionsData } = await sanityFetch({
    query: DENTAL_CARE_OPTIONS_QUERY,
  });
  return dentalCareOptionsData;
}

//! Fetchers for Dental Anxiety Banner Section
export async function getDentalAnxietyBannerData() {
  const { data: dentalAnxietyBannerData } = await sanityFetch({
    query: DENTAL_ANXIETY_BANNER_QUERY,
  });
  return dentalAnxietyBannerData as DENTAL_ANXIETY_BANNER_QUERY_RESULT;
}

//! Fetchers for Feedbacks Section
//? Return only the feedback items for the current page.
export async function getFeedbacksSectionData(page = 1, pageSize = 3) {
  const { data } = await sanityFetch({
    query: FEEDBACKS_SECTION_QUERY,
  });

  if (!data) return null;

  const items = data.items ?? [];
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    section: data,
    items: items.slice(start, start + pageSize),
    total,
    totalPages,
    currentPage,
  };
}
