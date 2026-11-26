import { notFound } from "next/navigation";
import { JobDetailClient, type Job } from "./JobDetailClient";
import { Metadata } from "next";
import { connectDB } from "@/lib/db/connect";
import { Job as JobModel } from "@/lib/db/models";
import { toPlain } from "@/lib/api/http";

// Cache each job page and refresh it every 10 minutes (ISR) instead of rendering per request.
export const revalidate = 600;

// No pages at build time; each job page is rendered on its first request, then cached.
export function generateStaticParams() {
    return [] as Array<{ slug: string }>;
}

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    try {
        await connectDB();
        const job = await JobModel.findOne({ $or: [{ slug }, { _id: slug.match(/^[0-9a-fA-F]{24}$/) ? slug : null }] });
        if (!job) {
            return {
                title: "Job Not Found - Tech Field Solution",
            };
        }
        return {
            title: `${job.title} - Careers at Tech Field Solution`,
            description: job.description,
            alternates: {
                canonical: `https://www.techfieldsolution.com/careers/${job.slug || slug}`,
            },
        };
    } catch {
        return {
            title: "Careers - Tech Field Solution",
        };
    }
}

export default async function JobDetailPage({ params }: PageProps) {
    const { slug } = await params;
    let jobData: Job | null = null;
    
    try {
        await connectDB();
        // Support finding by slug or mongo ID
        const rawJob = await JobModel.findOne({ $or: [{ slug }, { _id: slug.match(/^[0-9a-fA-F]{24}$/) ? slug : null }] }).lean();
        if (rawJob) {
            const plain = toPlain(rawJob);
            jobData = {
                ...plain,
                id: plain.slug || plain._id.toString(),
                _id: plain._id.toString(),
            } as Job;
        }
    } catch (error) {
        console.error("Error loading job details page:", error);
        // Throw rather than notFound(): on a failed refresh, ISR keeps serving the last good page.
        throw error;
    }

    if (!jobData) {
        notFound();
    }

    return <JobDetailClient job={jobData} />;
}
