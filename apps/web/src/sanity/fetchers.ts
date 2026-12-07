import { sanityFetch } from "@/sanity/live";

import {
  HOME_PAGE_QUERY,
  ABOUT_SECTION_QUERY,
  CLINIC_INFO_QUERY,
} from "@/sanity/queries";
import type {
  HOME_PAGE_QUERY_RESULT,
  ABOUT_SECTION_QUERY_RESULT,
  CLINIC_INFO_QUERY_RESULT,
} from "@/sanity/types";

// Fetchers for Hero Section
export async function getHomePageData() {
  const { data: homePageData } = await sanityFetch({
    query: HOME_PAGE_QUERY,
  });
  return homePageData as HOME_PAGE_QUERY_RESULT;
}

// Fetchers for About Section
export async function getAboutSectionData() {
  const { data: aboutSectionData } = await sanityFetch({
    query: ABOUT_SECTION_QUERY,
  });
  return aboutSectionData as ABOUT_SECTION_QUERY_RESULT;
}

// Fetchers for Clinic Info, widget and Contact Section
export async function getClinicInfoData() {
  const { data: clinicInfoData } = await sanityFetch({
    query: CLINIC_INFO_QUERY,
  });
  return clinicInfoData as CLINIC_INFO_QUERY_RESULT;
}
