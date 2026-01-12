import { notFound } from "next/navigation";
import { JobDetailClient } from "./JobDetailClient";
import { Metadata } from "next";

// Mock Data Source
const JOBS = [
    {
        id: "full-stack-development",
        title: "Full Stack Developer",
        type: "Full-time",
        location: "Kolkata / Remote",
        department: "Engineering",
        experience: "2-4 years",
        description: "We are looking for a skilled Full Stack Developer to join our dynamic team. You will be responsible for developing and maintaining high-quality web applications, ensuring they are robust, scalable, and user-friendly. You will work across the entire stack, from database design to front-end implementation.",
        responsibilities: [
            "Develop and maintain scalable web applications using Next.js, React, and Node.js.",
            "Collaborate with cross-functional teams to define, design, and ship new features.",
            "Ensure the best possible performance, quality, and responsiveness of applications.",
            "Identify and correct bottlenecks and fix bugs.",
            "Help maintain code quality, organization, and automation.",
            "Participate in code reviews and provide constructive feedback."
        ],
        requirements: [
            "Proven experience as a Full Stack Developer or similar role.",
            "Strong proficiency in JavaScript, TypeScript, and modern frameworks (React, Next.js).",
            "Experience with server-side technologies like Node.js and Express.",
            "Familiarity with database systems (PostgreSQL, MongoDB).",
            "Understanding of RESTful APIs and GraphQL.",
            "Knowledge of code versioning tools, such as Git.",
            "Excellent problem-solving skills and attention to detail."
        ],
        benefits: [
            "Competitive salary and equity package",
            "Health, dental, and vision insurance",
            "Flexible work hours and remote options",
            "Professional development budget",
            "Latest hardware (MacBook Pro)"
        ]
    },
    {
        id: "ui-ux-designer",
        title: "UI/UX Designer",
        type: "Full-time",
        location: "Remote",
        department: "Design",
        experience: "3+ years",
        description: "We are seeking a creative UI/UX Designer to design software and platforms that meet people's needs. You will combine interfaces and workflows to enhance user experience. You should be an analytical and creative designer who is able to grasp user needs and solve problems.",
        responsibilities: [
            "Understand product specifications and user psychology.",
            "Conduct concept and usability testing and gather feedback.",
            "Create personas through user research and data.",
            "Define the right interaction model and evaluate its success.",
            "Develop wireframes and prototypes around customer needs.",
            "Find creative ways to solve UX problems (e.g. usability, findability)."
        ],
        requirements: [
            "Proven experience as a UX/UI Designer or similar role.",
            "Strong portfolio of design projects.",
            "Background in project management and research.",
            "Familiarity with interaction design and information architecture.",
            "Proficient in design software (e.g. Figma, Adobe XD).",
            "Problem-solving aptitude/Analytical mind with a business acumen.",
            "Excellent communication skills."
        ],
        benefits: [
            "Competitive salary",
            "Remote-first culture",
            "Annual team retreats",
            "Health and wellness stipend",
            "Learning allowance"
        ]
    },
    {
        id: "mobile-developer",
        title: "Mobile App Developer",
        type: "Full-time",
        location: "Remote",
        department: "Engineering",
        experience: "2-5 years",
        description: "We are looking for a Mobile App Developer to design and build the next generation of our mobile applications. You will work closely with other app development and technical teams. You should be able to write clean code and ensure your applications run smoothly.",
        responsibilities: [
            "Support the entire application lifecycle (concept, design, test, release and support).",
            "Produce fully functional mobile applications writing clean code.",
            "Gather specific requirements and suggest solutions.",
            "Write unit and UI tests to identify malfunctions.",
            "Troubleshoot and debug to optimize performance.",
            "Design interfaces to improve user experience."
        ],
        requirements: [
            "Proven work experience as a Mobile Developer.",
            "Demonstrable portfolio of released applications on the App store or the Android market.",
            "In-depth knowledge of at least one programming language like Swift and Java.",
            "Experience with third-party libraries and APIs.",
            "Familiarity with OOP design principles.",
            "Excellent analytical skills with a good problem-solving attitude."
        ],
        benefits: [
            "Competitive compensation",
            "Flexible PTO policy",
            "Home office stipend",
            "Medical insurance",
            "Performance bonuses"
        ]
    },
    {
        id: "digital-marketing-specialist",
        title: "Digital Marketing Specialist",
        type: "Full-time",
        location: "Kolkata",
        department: "Marketing",
        experience: "1-3 years",
        description: "We are looking for a Digital Marketing Specialist to develop, implement, track and optimize our digital marketing campaigns across all digital channels. You should have a strong grasp of current marketing tools and strategies and be able to lead integrated digital marketing campaigns from concept to execution.",
        responsibilities: [
            "Plan and execute all digital marketing, including SEO/SEM, marketing database, email, social media and display advertising campaigns.",
            "Design, build and maintain our social media presence.",
            "Measure and report performance of all digital marketing campaigns, and assess against goals (ROI and KPIs).",
            "Identify trends and insights, and optimize spend and performance based on the insights.",
            "Brainstorm new and creative growth strategies.",
            "Collaborate with internal teams to create landing pages and optimize user experience."
        ],
        requirements: [
            "Proven working experience in digital marketing.",
            "Demonstrable experience leading and managing SEO/SEM, marketing database, email, social media and/or display advertising campaigns.",
            "Highly creative with experience in identifying target audiences and devising digital campaigns that engage, inform and motivate.",
            "Experience in optimizing landing pages and user funnels.",
            "Solid knowledge of website analytics tools (e.g., Google Analytics).",
            "Working knowledge of HTML, CSS, and JavaScript development and constraints."
        ],
        benefits: [
            "Competitive salary",
            "Performance-based incentives",
            "Health insurance",
            "Casual dress code",
            "Free snacks and beverages"
        ]
    }
];

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const job = JOBS.find((j) => j.id === slug);

    if (!job) {
        return {
            title: "Job Not Found - Tech Field Solution",
        };
    }

    return {
        title: `${job.title} - Careers at Tech Field Solution`,
        description: job.description,
    };
}

export function generateStaticParams() {
    return JOBS.map((job) => ({
        slug: job.id,
    }));
}

export default async function JobDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const job = JOBS.find((j) => j.id === slug);

    if (!job) {
        notFound();
    }

    return <JobDetailClient job={job} />;
}
