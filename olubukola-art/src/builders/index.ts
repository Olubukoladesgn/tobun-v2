// Main Sanity API exports
export { sanityClient } from "./client";

// Artwork exports
export { galleryApi, galleryAlbumApi } from "./gallery/api";
export * from "./gallery/hooks";

// Blog exports
export { blogApi, authorApi, postCategoryApi } from "./blog/api";
export * from "./blog/hooks";

// Event exports
export { eventApi } from "./events/api";
export * from "./events/hooks";

// Site exports
export {
  serviceApi,
  testimonialApi,
  faqApi,
  companyApi,
  advertsApi,
  statsApi,
} from "./site/api";
export * from "./site/hooks";
