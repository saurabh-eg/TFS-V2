
export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
    categoryLabel: string;
    author: string;
    authorImage: string;
    date: string;
    readTime: string;
    featured: boolean;
}

export const categories = [
    { value: "all", label: "All Posts" },
    { value: "technology", label: "Technology" },
    { value: "development", label: "Development" },
    { value: "design", label: "Design" },
    { value: "business", label: "Business" },
    { value: "ai", label: "AI & ML" },
];

export const blogPosts: BlogPost[] = [
    {
        slug: "cloud-migration-guide",
        title: "How to Successfully Migrate Your Business to the Cloud",
        excerpt: "A comprehensive guide to planning and executing a successful cloud migration strategy for your business, covering key considerations and best practices.",
        image: "/images/hero/hero-bg-1.webp",
        category: "technology",
        categoryLabel: "Technology",
        author: "Sarah Johnson",
        authorImage: "/images/team/member-1.webp",
        date: "Jan 5, 2025",
        readTime: "8 min read",
        featured: true,
    },
    {
        slug: "ai-business-automation",
        title: "Leveraging AI for Business Process Automation",
        excerpt: "Discover how artificial intelligence is transforming business operations through intelligent automation and machine learning solutions.",
        image: "/images/projects/project-2.webp",
        category: "ai",
        categoryLabel: "AI & ML",
        author: "Michael Chen",
        authorImage: "/images/team/member-2.webp",
        date: "Jan 3, 2025",
        readTime: "6 min read",
        featured: true,
    },
    {
        slug: "react-best-practices-2025",
        title: "React Best Practices for 2025: What's Changed",
        excerpt: "Stay up-to-date with the latest React patterns, hooks, and performance optimization techniques for modern web development.",
        image: "/images/projects/project-3.webp",
        category: "development",
        categoryLabel: "Development",
        author: "Emily Davis",
        authorImage: "/images/team/member-3.webp",
        date: "Dec 28, 2024",
        readTime: "10 min read",
        featured: false,
    },
    {
        slug: "ux-design-trends",
        title: "Top UX Design Trends Shaping Digital Experiences",
        excerpt: "Explore the latest UX design trends that are creating more intuitive, accessible, and engaging user experiences.",
        image: "/images/projects/project-4.webp",
        category: "design",
        categoryLabel: "Design",
        author: "Alex Thompson",
        authorImage: "/images/team/member-4.webp",
        date: "Dec 22, 2024",
        readTime: "7 min read",
        featured: false,
    },
    {
        slug: "digital-transformation-strategy",
        title: "Building a Successful Digital Transformation Strategy",
        excerpt: "Learn how to create and implement a digital transformation roadmap that drives business growth and innovation.",
        image: "/images/projects/project-1.webp",
        category: "business",
        categoryLabel: "Business",
        author: "Robert Martinez",
        authorImage: "/images/team/member-1.webp",
        date: "Dec 18, 2024",
        readTime: "9 min read",
        featured: false,
    },
    {
        slug: "cybersecurity-best-practices",
        title: "Essential Cybersecurity Practices for Modern Businesses",
        excerpt: "Protect your digital assets with these essential security practices and strategies for preventing cyber threats.",
        image: "/images/projects/project-2.webp",
        category: "technology",
        categoryLabel: "Technology",
        author: "Lisa Chang",
        authorImage: "/images/team/member-2.webp",
        date: "Dec 15, 2024",
        readTime: "8 min read",
        featured: false,
    },
    {
        slug: "mobile-app-development-guide",
        title: "The Complete Guide to Mobile App Development in 2025",
        excerpt: "Everything you need to know about building successful mobile applications, from planning to deployment.",
        image: "/images/projects/project-3.webp",
        category: "development",
        categoryLabel: "Development",
        author: "James Wilson",
        authorImage: "/images/team/member-3.webp",
        date: "Dec 10, 2024",
        readTime: "12 min read",
        featured: false,
    },
    {
        slug: "machine-learning-applications",
        title: "Real-World Machine Learning Applications for Business",
        excerpt: "Discover practical ML applications that are solving real business problems and creating competitive advantages.",
        image: "/images/projects/project-4.webp",
        category: "ai",
        categoryLabel: "AI & ML",
        author: "Jennifer Adams",
        authorImage: "/images/team/member-4.webp",
        date: "Dec 5, 2024",
        readTime: "7 min read",
        featured: false,
    },
];
