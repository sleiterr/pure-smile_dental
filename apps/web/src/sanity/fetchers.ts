import { sanityFetch } from "@/sanity/live";

import {
  HOME_PAGE_QUERY,
  ABOUT_SECTION_QUERY,
  CLINIC_INFO_QUERY,
  SERVICE_BY_SLUG_QUERY,
  SERVICES_LIST_QUERY,
  SERVICES_SECTION_QUERY,
} from "@/sanity/queries";
import type {
  HOME_PAGE_QUERY_RESULT,
  ABOUT_SECTION_QUERY_RESULT,
  CLINIC_INFO_QUERY_RESULT,
  SERVICE_BY_SLUG_QUERY_RESULT,
  SERVICES_LIST_QUERY_RESULT,
  SERVICES_SECTION_QUERY_RESULT,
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
export async function getServicesData(page = 1, pageSize = 3) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const { data } = await sanityFetch({
    query: SERVICES_LIST_QUERY,
    params: { start, end },
  });

  const { items, total } = data as SERVICES_LIST_QUERY_RESULT;

  return {
    items,
    total,
    totalPage: Math.max(1, Math.ceil(total / pageSize)),
  };
}
