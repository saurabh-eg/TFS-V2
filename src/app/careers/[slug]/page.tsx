import { notFound } from "next/navigation";
import { JobDetailClient, type Job } from "./JobDetailClient";
import { Metadata } from "next";
import { connectDB } from "@/lib/db/connect";
import { Job as JobModel } from "@/lib/db/models";
import { toPlain } from "@/lib/api/http";

export const dynamic = "force-dynamic";
export const revalidate = 0;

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
        notFound();
    }

    if (!jobData) {
        notFound();
    }

    return <JobDetailClient job={jobData} />;
}
