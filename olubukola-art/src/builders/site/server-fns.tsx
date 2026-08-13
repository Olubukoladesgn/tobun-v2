import { createServerFn } from "@tanstack/react-start";
import {
  serviceApi,
  testimonialApi,
  faqApi,
  companyApi,
  advertsApi,
  statsApi,
  pageHeroApi,
  contactApi,
} from "./api";

// Service server functions
export const getAllServices = createServerFn({ method: "GET" }).handler(
  async () => {
    return await serviceApi.getAllServices();
  }
);

export const getFeaturedServices = createServerFn({ method: "GET" }).handler(
  async () => {
    return await serviceApi.getFeaturedServices();
  }
);

export const getServiceBySlug = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    return await serviceApi.getServiceBySlug(slug);
  });

// Testimonial server functions
export const getAllTestimonials = createServerFn({ method: "GET" }).handler(
  async () => {
    return await testimonialApi.getAllTestimonials();
  }
);

// FAQ server functions
export const getAllFaqs = createServerFn({ method: "GET" }).handler(
  async () => {
    return (await faqApi.getAllFaqs()) as any;
  }
);

export const getFeaturedFaqs = createServerFn({ method: "GET" }).handler(
  async () => {
    return (await faqApi.getFeaturedFaqs()) as any;
  }
);

// Company server functions
export const getAllCompanies = createServerFn({ method: "GET" }).handler(
  async () => {
    return await companyApi.getAllCompanies();
  }
);

export const getAdvertsSection = createServerFn({ method: "GET" }).handler(
  async () => {
    return await advertsApi.getAdvertsSection();
  }
);

export const getStatsSection = createServerFn({ method: "GET" }).handler(
  async () => {
    return await statsApi.getStatsSection();
  }
);

// Page hero server functions
export const getAllPageHeroes = createServerFn({ method: "GET" }).handler(
  async () => {
    return await pageHeroApi.getAllPageHeroes();
  }
);

// Contact info server function
export const getContactInfo = createServerFn({ method: "GET" }).handler(
  async () => {
    return await contactApi.getContactInfo();
  }
);
