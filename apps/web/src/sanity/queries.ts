import { defineQuery } from "next-sanity";

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage"][0]{
    heroEyebrow,
    heroTitle,
    heroTitleAccent,
    heroTitleEnd,
    heroText,
    heroImage{
      ...,
      asset->{url}
    },
    heroPrimaryButton,
    heroPhone,
    heroCallButton,
    heroPhone,
  }
`);
