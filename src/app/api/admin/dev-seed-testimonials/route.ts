import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Testimonial } from "@/lib/db/models";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const seedTestimonials = [
  {
    clientName: "Ella Murray",
    clientRole: "Studio, UK",
    company: "Umbr-ella",
    content: "I've worked with Envizn Labs on a few different website development projects now. They've been absolutely brilliant every single time. I'd say I'm quite particular when it comes to details, especially around transitions and animations. And they've been amazing in trying to bring my vision to life every time.",
    rating: 5,
    image: "/images/clients/ella-murray.webp",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: true,
    isActive: true,
    order: 1,
  },
  {
    clientName: "Sara Kukur",
    clientRole: "CEO & Founder",
    company: "TechStartup Inc.",
    content: "Working with Tech Field Solution was transformative. Their team delivered a cutting-edge web application that exceeded our expectations in every way.",
    rating: 5,
    image: "https://res.cloudinary.com/dbvmdhdjl/image/upload/v1781036668/techfieldsolution/testimonials/y2ry7go8spb8lubsjxkt.jpg",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: true,
    isActive: true,
    order: 2,
  },
  {
    clientName: "Jane Miller",
    clientRole: "VP of Product",
    company: "Vortex Inc.",
    content: "The video testimonials feature has significantly enhanced our marketing conversion rate. Highly recommend their software development services!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=800",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: true,
    isActive: true,
    order: 3,
  },
  {
    clientName: "David Wilson",
    clientRole: "Director of Operations",
    company: "Enterprise Corp",
    content: "Professional, reliable, and innovative. Tech Field Solution consistently delivers high-quality solutions on time and within budget.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=800",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    featured: true,
    isActive: true,
    order: 4,
  },
];

export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { success: false, message: "Dev seed is only available in development environment" },
      { status: 403 }
    );
  }

  try {
    await connectDB();

    // Clear existing testimonials
    await Testimonial.deleteMany({});

    // Insert seeded testimonials
    const created = await Testimonial.insertMany(seedTestimonials);

    return NextResponse.json(
      {
        success: true,
        message: "Database seeded with design testimonials successfully",
        count: created.length,
        items: created,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Seeding failed",
      },
      { status: 500 }
    );
  }
}
