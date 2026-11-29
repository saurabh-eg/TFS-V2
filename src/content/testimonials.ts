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

// Approved by the client on 2026-11-29 (keep his written approval on file). No star rating: he gave none.
export const testimonials: Testimonial[] = [
  {
    id: "shashwat-kumar-doctor-help",
    content:
      "We started in February and by April the app was working. Now patients here book doctors and lab tests from their phone instead of waiting at the clinic. The Tech Field Solution team was patient with all my changes. Really happy with their work.",
    clientName: "Shashwat Kumar",
    clientRole: "Founder",
    company: "Doctor Help",
  },
];
