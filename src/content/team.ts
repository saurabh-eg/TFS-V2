/** Team members shown on /about. Edit here. Social links are optional. */

export interface TeamMember {
  name: string;
  slug: string;
  position: string;
  bio: string;
  image: string;
  social: { twitter?: string; linkedin?: string; github?: string; portfolio?: string };
}

export const team: TeamMember[] = [
  {
    "name": "Dr. Sujeet Kumar Yadav",
    "slug": "dr-sujeet-kumar-yadav",
    "position": "CEO",
    "bio": "",
    "image": "https://res.cloudinary.com/dbvmdhdjl/image/upload/v1790014362/techfieldsolution/team/cn8xuv717lgtuugprvjj.jpg",
    "social": {}
  },
  {
    "name": "Shashi Bhushan Kumar",
    "slug": "shashi-bhushan-kumar",
    "position": "Software Developer",
    "bio": "I’m a Full Stack Developer passionate about building scalable web applications and solving real-world problems with technology.\nCurrently, I’m the Founder and Developer behind&nbsp;SemesterExam.com, a platform designed to help B.Tech students access concise semester notes and exam resources.\nI enjoy working across the full stack and turning ideas into functional, user-focused products.\n💻 Tech Stack\n• React• Next.js• Node.js• MongoDB• JavaScript\n🎉 What I Do\n• Build full-stack web applications\n• Contribute to open-source projects\n• Develop educational platforms that help students learn faster\n🎓 I’m currently pursuing a Bachelor’s degree in Computer Science Engineering at Biju Patnaik University of Technology.I’m always interested in collaborating on meaningful projects and exploring opportunities in software development.\n🔗 Portfolio: shashibhushan.me\n🔗 Project: SemesterExam.com",
    "image": "https://res.cloudinary.com/dbvmdhdjl/image/upload/v1789627515/1000041444.jpg_i8yzz0.jpg",
    "social": {
      "twitter": "https://x.com/maibhushan",
      "linkedin": "https://www.linkedin.com/in/shashi-tech/",
      "github": "https://github.com/shashibhushan21",
      "portfolio": "https://www.shashibhushan.me"
    }
  },
  {
    "name": "Saurabh Kumar Mishra",
    "slug": "saurabh-kumar-mishra",
    "position": "Software Developer",
    "bio": "",
    "image": "https://res.cloudinary.com/dbvmdhdjl/image/upload/v1782682803/techfieldsolution/team/hzq6v27sgx5lhkdzcwhj.jpg",
    "social": {
      "linkedin": "https://www.linkedin.com/in/me-saurabh-mishra/",
      "github": "https://github.com/saurabh-eg",
      "portfolio": "https://saurabhmishra.tech"
    }
  },
  {
    "name": "Anjali Singh",
    "slug": "anjali-singh",
    "position": "Human Resources",
    "bio": "",
    "image": "https://res.cloudinary.com/dbvmdhdjl/image/upload/v1782683159/techfieldsolution/team/gxyunrdvtapypjeta9mb.jpg",
    "social": {}
  }
];
