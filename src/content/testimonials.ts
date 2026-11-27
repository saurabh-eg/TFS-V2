/**
 * Client testimonials for the homepage. The section hides itself while this
 * list is empty. Add only real, attributable quotes (with the client's OK).
 */

export interface Testimonial {
  id: string;
  content: string;
  clientName: string;
  clientRole?: string;
  company?: string;
  /** 1–5 */
  rating?: number;
  image?: string;
  /** Optional video testimonial URL */
  videoUrl?: string;
}

export const testimonials: Testimonial[] = [];
