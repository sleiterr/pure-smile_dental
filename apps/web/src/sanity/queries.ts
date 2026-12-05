import { defineQuery } from "next-sanity";

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0]{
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
    heroStatus,
    
    }
    `);

export const ABOUT_SECTION_QUERY = defineQuery(`
      *[_type == "homePage" && _id == "homePage"][0]{
        aboutImage{
          ...,
          asset->{url}
        },
        aboutEyebrow,
        aboutTitle,
        aboutText,
    aboutListTitle,
    aboutFeatures
  }
`);
