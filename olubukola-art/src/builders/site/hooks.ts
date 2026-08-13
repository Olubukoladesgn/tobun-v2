import { useQuery } from "@tanstack/react-query";
import {
  getAllServices,
  getFeaturedServices,
  getServiceBySlug,
  getAllTestimonials,
  getAllFaqs,
  getFeaturedFaqs,
  getAllCompanies,
  getAdvertsSection,
  getStatsSection,
  getAllPageHeroes,
  getContactInfo,
} from "./server-fns";
import {
  services,
  testimonials,
  faqs,
  companies,
  featuredServices,
  featuredFaqs,
  statsSection,
  pageHeroes,
  contactInfo,
} from "./placeholder";

export const useServices = () => {
  return useQuery({
    queryKey: ["services"],
    queryFn: getAllServices,
    placeholderData: services,
  });
};

export const useFeaturedServices = () => {
  return useQuery({
    queryKey: ["services", "featured"],
    queryFn: getFeaturedServices,
    placeholderData: featuredServices,
  });
};

export const useService = (slug: string) => {
  return useQuery({
    queryKey: ["service", slug],
    queryFn: () => getServiceBySlug({ data: slug }),
    enabled: !!slug,
    placeholderData: services.find((service) => service.slug === slug) || null,
  });
};

// Testimonial hooks
export const useTestimonials = () => {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: getAllTestimonials,
    placeholderData: testimonials,
  });
};

// FAQ hooks
export const useFaqs = () => {
  return useQuery({
    queryKey: ["faqs"],
    queryFn: getAllFaqs,
    placeholderData: faqs,
  });
};

export const useFeaturedFaqs = () => {
  return useQuery({
    queryKey: ["faqs", "featured"],
    queryFn: getFeaturedFaqs,
    placeholderData: featuredFaqs,
  });
};

// Company hooks
export const useCompanies = () => {
  return useQuery({
    queryKey: ["companies"],
    queryFn: getAllCompanies,
    placeholderData: companies,
  });
};

export const useAdvertsSection = () => {
  return useQuery({
    queryKey: ["adverts-section"],
    queryFn: getAdvertsSection,
    placeholderData: null,
  });
};

export const useStatsSection = () => {
  return useQuery({
    queryKey: ["stats-section"],
    queryFn: getStatsSection,
    placeholderData: statsSection,
  });
};

// Page hero hooks — one Sanity doc per page (page_hero.page). Fetches every
// page_hero doc once and caches it; usePageHero() below picks the one for a
// given page so each route only needs a one-line call.
export const usePageHeroes = () => {
  return useQuery({
    queryKey: ["page-heroes"],
    queryFn: getAllPageHeroes,
    placeholderData: pageHeroes,
  });
};

// Convenience wrapper for a single page's hero image. Returns `imageUrl:
// null` (not the raw Sanity response) whenever nothing has been uploaded
// yet for that page, so callers can just do `src={imageUrl || "/images/..."}`.
export const usePageHero = (page: string) => {
  const { data, isPlaceholderData } = usePageHeroes();
  const hero = data?.find((item: any) => item.page === page);

  return {
    imageUrl: hero?.image?.url ?? null,
    alt: hero?.image?.alt || undefined,
    isLoading: isPlaceholderData,
  };
};

// Contact info hook — powers the footer's email/phone/WhatsApp/locations/
// YouTube/TikTok, previously hardcoded via SOCIAL_MEDIA in utils/enums.ts.
export const useContactInfo = () => {
  return useQuery({
    queryKey: ["contact-info"],
    queryFn: getContactInfo,
    placeholderData: contactInfo,
  });
};
