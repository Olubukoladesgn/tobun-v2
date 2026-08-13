import { defineQuery } from "groq";

export const allServicesQuery =
  defineQuery(`*[_type == "service"] | order(order asc, _createdAt desc) {
  _id,
  _type,
  "title": coalesce(title, ""),
  "slug": coalesce(slug.current, ""),
  "description": coalesce(description, ""),
  "order": coalesce(order, 0),
  "featured": coalesce(featured, false),
  image {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  },
  hero_image {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);

export const allTestimonialsQuery =
  defineQuery(`*[_type == "testimonial"] | order(_createdAt desc) {
  _id,
  _type,
  "name": coalesce(name, ""),
  "rating": coalesce(rating, 0),
  "company": coalesce(company, ""),
  "quote": coalesce(quote, ""),
  avatar {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);

export const allFaqsQuery =
  defineQuery(`*[_type == "faq"] | order(order asc, _createdAt desc) {
  _id,
  _type,
  "question": coalesce(question, ""),
  "answer": coalesce(answer, ""),
  "order": coalesce(order, 0),
  "featured": coalesce(featured, false)
}`);

export const allCompaniesQuery =
  defineQuery(`*[_type == "company"] | order(title asc) {
  _id,
  _type,
  "title": coalesce(title, ""),
  logo {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);

export const featuredServicesQuery =
  defineQuery(`*[_type == "service" && featured == true] | order(order asc) {
  _id,
  _type,
  "title": coalesce(title, ""),
  "slug": coalesce(slug.current, ""),
  "description": coalesce(description, ""),
  "order": coalesce(order, 0),
  "featured": coalesce(featured, false),
   image {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);

export const serviceBySlugQuery =
  defineQuery(`*[_type == "service" && slug.current == $slug][0] {
  _id,
  _type,
  "title": coalesce(title, ""),
  "slug": coalesce(slug.current, ""),
  "description": coalesce(description, ""),
  "order": coalesce(order, 0),
  "featured": coalesce(featured, false),
   image {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);

export const featuredFaqsQuery =
  defineQuery(`*[_type == "faq" && featured == true] | order(order asc) {
  _id,
  _type,
  "question": coalesce(question, ""),
  "answer": coalesce(answer, ""),
  "order": coalesce(order, 0),
  "featured": coalesce(featured, false)
}`);

export const advertsSectionQuery =
  defineQuery(`*[_type == "adverts_section" && enabled == true][0] {
  _id,
  _type,
  "slug": coalesce(slug.current, ""),
  "enabled": coalesce(enabled, true),
  "adverts": coalesce(
    adverts[]{
      "title": coalesce(title, ""),
      "slug": coalesce(slug.current, ""),
      image {
        "url": coalesce(asset->url, null),
        "alt": coalesce(alt, "")
      }
    },
    []
  )
}`);

export const statsSectionQuery =
  defineQuery(`*[_type == "stats_section" && enabled == true][0] {
  _id,
  _type,
  "enabled": coalesce(enabled, true),
  "stats": coalesce(
    stats[]{
      "value": coalesce(value, ""),
      "label": coalesce(label, "")
    },
    []
  )
}`);

// One document per page (page_hero.page: "home" | "about" | "services" |
// "gallery" | "blog" | "events" | "faqs") — the hero image shown at the top
// of that page, editable from Studio any time.
export const pageHeroesQuery = defineQuery(`*[_type == "page_hero"] {
  _id,
  _type,
  "page": coalesce(page, ""),
  image {
    "url": coalesce(asset->url, null),
    "alt": coalesce(alt, "")
  }
}`);

export const contactInfoQuery =
  defineQuery(`*[_type == "contact_info" && enabled == true][0] {
  _id,
  _type,
  "enabled": coalesce(enabled, true),
  "email": coalesce(email, ""),
  "phone": coalesce(phone, ""),
  "whatsapp": coalesce(whatsapp, ""),
  "locations": coalesce(locations, []),
  "youtube": coalesce(youtube, ""),
  "tiktok": coalesce(tiktok, "")
}`);
