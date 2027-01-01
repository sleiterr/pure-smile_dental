import { defineQuery } from "next-sanity";

// Queries for fetching home page data from Sanity CMS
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

// Queries for fetching about section data from Sanity CMS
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

// Queries for fetching clinic information from Sanity CMS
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

// Queries for fetching the services section from Sanity CMS
export const SERVICES_SECTION_QUERY =
  defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  servicesSection{
    servicesEyebrow,
    heading,
    headingAccent,
    description
  }
}`);

// Queries for fetching the list of services from Sanity CMS
export const SERVICES_LIST_QUERY = defineQuery(`
  {
    "items": *[_type == "service" && defined(slug.current)]
      | order(order asc, title asc, _id asc) {
        _id,
        title,
        "slug": slug.current,
        excerpt,
        cardImage {
          ...,
          asset->{_id, url, metadata{lqip}}
        }
      },
    "total": count(*[_type == "service" && defined(slug.current)])
  }
`);

// Queries for fetching a single service by its slug from Sanity CMS
export const SERVICE_BY_SLUG_QUERY =
  defineQuery(`*[_type == "service" && slug.current == $slug][0]{
_id,
"title": coalesce(heroTitle, title),
heroImage,
aboutHeading,
aboutText,
benefitsHeading,
benefits[]{_key, title, description, image},
expectHeading,
expectText
}`);

// Queries for fetching all service slugs from Sanity CMS
export const SERVICE_SLUGS_QUERY = defineQuery(`
  *[_type == "service" && defined(slug.current)].slug.current
  `);

// Queries for fetching the emergency banner from Sanity CMS
export const EMERGENCY_BANNER_QUERY = defineQuery(`
  *[_type == "homePage" && _id == 'homePage'][0].emergencyBanner {
    eyebrow,
    title,
    text,
    callLabel,
    linkLabel,
    linkUrl
  }
`);

// Queries for fetching the "Why Choose Us" section from Sanity CMS
export const WHY_CHOOSE_US_QUERY = defineQuery(`
  *[_type == 'homePage' && _id == "homePage"][0].whyChooseUs {
    eyebrow,
    heading,
    text,
    image{
      ...,
      asset->{url}
    },
    features[]{
      _key,
      icon,
      title,
      description
    }
  }
  `);

// Queries for fetching the team section from Sanity CMS
export const TEAM_SECTION_QUERY =
  defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  team{
    teamEyebrow,
    heading,
    headingAccent,
    description
  }
}`);

// Queries for fetching all team member slugs from Sanity CMS
export const TEAM_SLUG_QUERY = defineQuery(`
  *[_type == "teamMember" && defined(slug.current)].slug.current
`);

// Queries for fetching the list of team members from Sanity CMS
export const TEAM_LIST_QUERY = defineQuery(`
  *[_type == "teamMember" && defined(slug.current)]
  | order(order asc, name asc, _id asc) {
    _id,
    name,
    "slug": slug.current,
    role,
    image{
      ...,
      asset->{_id, url, metadata{lqip}}
    }
  }
`);

// Queries for fetching a single team member by its slug from Sanity CMS
export const TEAM_MEMBER_BY_SLUG_QUERY = defineQuery(`
  *[_type == "teamMember" && slug.current == $slug][0]{
  _id,
  name,
  role,
  intro,
  bio,
  focusAreas,
  image{
    ...,
    asset->{_id, url, metadata{lqip}}
  }
  }
`);

// Queries for fetching the dental care options section from Sanity CMS
export const DENTAL_CARE_OPTIONS_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0] {
    dentalCareOptions {
      optionsEyebrow,
      heading,
      headingAccent,
      description,
      cards[]{
        _key,
        title,
        text,
        link{
          label,
          url
        },
        listTitle,
        items[]
      }
    }
  }
  `);

// Queries for fetching the dental anxiety banner from Sanity CMS
export const DENTAL_ANXIETY_BANNER_QUERY = defineQuery(`
  *[_type == "homePage" && _id == 'homePage'][0].dentalAnxietyBanner {
    eyebrow,
    title,
    text,
    image{
      ...,
      asset->{url}
    },
    linkLabel,
    linkUrl
  }
`);

export const FEEDBACKS_SECTION_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0].feedbacks {
    eyebrow,
    heading,
    headingAccent,
    description,
    items[]{
      _key,
      text,
      rating,
      image{
        ...,
        asset->{url}
      },
      author,
      authorLabel
    }
  }
`);
