/** Homepage FAQ section (also emitted as FAQ schema). Edit here. */

export interface FAQ { question: string; answer: string }

export const faqs: FAQ[] = [
  {
    "question": "What services does Tech Field Solution offer?",
    "answer": "We offer a comprehensive range of digital services including custom software development, web and mobile application development, UI/UX design, cloud solutions, cybersecurity consulting, and ongoing technical support. Our team specializes in creating tailored solutions that align with your business goals."
  },
  {
    "question": "How long does a typical project take to complete?",
    "answer": "Project timelines vary based on scope and complexity. A simple website might take 4-6 weeks, while complex enterprise applications can take 3-6 months or more. During our discovery phase, we provide detailed timelines and milestones to keep you informed every step of the way."
  },
  {
    "question": "What technologies do you specialize in?",
    "answer": "Our expertise spans modern technologies including React, Next.js, Node.js, Python, TypeScript, AWS, Azure, and various databases. We continuously update our skills to leverage the latest tools and frameworks that best serve your project needs."
  },
  {
    "question": "Do you provide ongoing support and maintenance?",
    "answer": "Absolutely! We offer 24/7 support and maintenance packages to ensure your solutions run smoothly. This includes bug fixes, security updates, performance optimization, and feature enhancements as your business grows."
  },
  {
    "question": "How do you ensure project quality and security?",
    "answer": "We follow industry best practices including code reviews, automated testing, and CI/CD pipelines. For security, we implement encryption, regular audits, and compliance with standards like GDPR and SOC 2 where applicable."
  }
];
