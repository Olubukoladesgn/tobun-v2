/**
 * GROQ queries. Each projects Sanity documents into the shapes in types.ts;
 * the only real conversions are images (asset → url/alt/size) and slugs.
 */

const img = `{ "url": asset->url, "alt": coalesce(alt, ""), "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`

const projectSummary = `{
  name,
  "slug": slug.current,
  linkTo,
  card { ..., "image": image${img} }
}`

const projectsList = `*[_type == "project" && defined(slug.current)] | order(order asc) ${projectSummary}`

export const settingsQuery = `*[_id == "siteSettings"][0]`

export const homeQuery = `{
  "homePage": *[_id == "homePage"][0]{
    ...,
    hero { ..., "portrait": portrait${img} },
    about { ..., card { ..., "image": image${img} } }
  },
  "testimonials": *[_type == "testimonial"] | order(order asc){
    quote, name, role, location, source, href
  },
  "projects": ${projectsList}
}`

export const workQuery = `{
  "workPage": *[_id == "workPage"][0],
  "works": *[_id == "homePage"][0].works,
  "projects": ${projectsList}
}`

export const certificatesQuery = `{
  "certificatesPage": *[_id == "certificatesPage"][0]{ ..., "badge": badge${img} },
  "certificates": *[_type == "certificate"] | order(order asc){
    title, description, verifyUrl, "image": image${img}
  }
}`

export const artistryQuery = `{
  "artistryPage": *[_id == "artistryPage"][0]{
    ...,
    "sideImage": sideImage${img},
    "artworks": artworks[]${img},
    "collage": collage${img}
  },
  "projects": ${projectsList}
}`

export const projectQuery = `{
  "project": *[_type == "project" && slug.current == $slug][0]{
    ...,
    "slug": slug.current,
    card { ..., "image": image${img} },
    body[]{
      ...,
      _type == "caseImage" => { "image": image${img} },
      _type == "imageText" => { "image": image${img} }
    }
  },
  "projects": ${projectsList}
}`
