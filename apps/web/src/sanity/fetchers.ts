import { sanityFetch } from "@/sanity/live";

import { HOME_PAGE_QUERY } from "@/sanity/queries";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity/types";

export async function getHomePageData() {
  const { data: homePageData } = await sanityFetch({
    query: HOME_PAGE_QUERY,
  });
  return homePageData as HOME_PAGE_QUERY_RESULT;
}
