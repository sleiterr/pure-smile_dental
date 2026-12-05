import { sanityFetch } from "@/sanity/live";

import { HOME_PAGE_QUERY, ABOUT_SECTION_QUERY } from "@/sanity/queries";
import type {
  HOME_PAGE_QUERY_RESULT,
  ABOUT_SECTION_QUERY_RESULT,
} from "@/sanity/types";

export async function getHomePageData() {
  const { data: homePageData } = await sanityFetch({
    query: HOME_PAGE_QUERY,
  });
  return homePageData as HOME_PAGE_QUERY_RESULT;
}

export async function getAboutSectionData() {
  const { data: aboutSectionData } = await sanityFetch({
    query: ABOUT_SECTION_QUERY,
  });
  return aboutSectionData as ABOUT_SECTION_QUERY_RESULT;
}
