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

// Each quote is approved in writing by the client (keep the approvals on file). No star ratings: none were given.
export const testimonials: Testimonial[] = [
  {
    id: "shashwat-kumar-doctor-help",
    content:
      "We started in February and by April the app was working. Now patients here book doctors and lab tests from their phone instead of waiting at the clinic. The Tech Field Solution team was patient with all my changes. Really happy with their work.",
    clientName: "Shashwat Kumar",
    clientRole: "Founder",
    company: "Doctor Help",
  },
  // Approved by the client on 2026-11-30.
  {
    id: "christos-azoidis-daytourguides",
    content:
      "Tech Field Solution built our whole marketplace, from bookings and payments to the guide dashboard. Travellers now book and pay for tours in their own language, and our guides manage everything in one place. The team understood what a tour business needs, and they still build new features for us.",
    clientName: "Christos Azoidis",
    clientRole: "Founder",
    company: "DayTourGuides",
  },
];
