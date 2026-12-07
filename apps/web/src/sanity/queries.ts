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

export const CLINIC_INFO_QUERY = defineQuery(`
  *[_type == "clinicInfo"][0]{
    name,
    address,
    mapsUrl,
    phone,
    email,
    acceptingPatients,
    statusOpenText,
    statusClosedText,
    openingHours[]{_key, day, open, close},
    phoneHours[]{_key, day, open, close}
  }
`);
