"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { 
  CheckCircle2, 
  ArrowUpRight, 
  Lightbulb, 
  Target, 
  Users, 
  Rocket,
  Award,
  Heart,
  Zap,
  Shield
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ===========================================
// Metadata (for static export, actual metadata in layout)
// ===========================================

// ===========================================
// Animation Hook
// ===========================================

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.7"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  
  return { ref, opacity, y, prefersReducedMotion };
}

// ===========================================
// Hero Section
// ===========================================

function AboutHero() {
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <Section background="default" spacing="lg" className="pt-32 md:pt-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            // About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
            We Build Digital Products That{" "}
            <span className="text-accent">Make an Impact</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
            Tech Field Solution is a forward-thinking technology company dedicated to delivering 
            innovative digital solutions. We combine cutting-edge technology with creative expertise 
            to help businesses thrive in the digital landscape.
          </p>
          <div className="flex flex-wrap gap-4">
            <AnimatedButton href="/contact" size="md">
              Start a Project
            </AnimatedButton>
            <AnimatedButton href="/services" size="md" variant="outline">
              Our Services
            </AnimatedButton>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <Image
              src="/images/about/about-img-1.webp"
              alt="Tech Field Solution Team"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
          
          {/* Floating Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -bottom-8 -left-8 bg-card-dark border border-white/10 rounded-xl p-6 shadow-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
                <Award className="w-7 h-7 text-accent" />
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">12+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}

// ===========================================
// Mission & Vision Section
// ===========================================

function MissionVision() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  
  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
      >
        {/* Mission */}
        <div className="bg-card-dark border border-white/5 rounded-2xl p-8 lg:p-10 hover:border-accent/30 transition-colors duration-300">
          <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
            <Target className="w-7 h-7 text-accent" />
          </div>
          <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Our Mission</h3>
          <p className="text-muted-foreground leading-relaxed">
            To empower businesses with innovative technology solutions that drive growth, 
            efficiency, and competitive advantage. We strive to be the trusted technology 
            partner that transforms ideas into reality, delivering measurable results 
            that exceed expectations.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-card-dark border border-white/5 rounded-2xl p-8 lg:p-10 hover:border-gold/30 transition-colors duration-300">
          <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
            <Lightbulb className="w-7 h-7 text-gold" />
          </div>
          <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Our Vision</h3>
          <p className="text-muted-foreground leading-relaxed">
            To be the leading digital transformation partner for businesses worldwide, 
            recognized for our innovation, excellence, and commitment to client success. 
            We envision a future where technology seamlessly enables every business 
            to achieve its full potential.
          </p>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Company Stats Section
// ===========================================

const companyStats = [
  { value: "150+", label: "Projects Delivered", icon: Rocket },
  { value: "98%", label: "Client Satisfaction", icon: Heart },
  { value: "50+", label: "Team Members", icon: Users },
  { value: "12+", label: "Years Experience", icon: Award },
];

function CompanyStats() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  
  return (
    <Section background="default" spacing="md">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
      >
        {companyStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center p-6 lg:p-8 bg-card-dark/50 rounded-2xl border border-white/5"
          >
            <div className="w-12 h-12 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-4">
              <stat.icon className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

// ===========================================
// Journey Timeline Section
// ===========================================

const journeyMilestones = [
  {
    year: "2012",
    title: "The Beginning",
    description: "Founded with a vision to transform businesses through technology. Started as a small team of passionate developers.",
  },
  {
    year: "2015",
    title: "Rapid Growth",
    description: "Expanded our services to include mobile development and cloud solutions. Team grew to 20+ professionals.",
  },
  {
    year: "2018",
    title: "AI & Innovation",
    description: "Pioneered AI/ML solutions for enterprise clients. Opened our second office and reached 100+ successful projects.",
  },
  {
    year: "2021",
    title: "Global Expansion",
    description: "Extended operations internationally with clients across 15+ countries. Launched dedicated R&D division.",
  },
  {
    year: "2024",
    title: "Industry Leader",
    description: "Recognized as a top technology partner with 150+ projects delivered and 98% client satisfaction rate.",
  },
];

function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <Section background="secondary" spacing="lg">
      <div ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
            // Our Journey
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Building Excellence Since <span className="text-accent">2012</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px" />

          {/* Milestones */}
          <div className="space-y-12 md:space-y-16">
            {journeyMilestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-accent rounded-full -translate-x-1/2 mt-2 z-10" />

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <span className="inline-block text-accent font-bold text-xl mb-2">{milestone.year}</span>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ===========================================
// Core Values Section
// ===========================================

const coreValues = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly push boundaries, embracing new technologies and creative approaches to solve complex challenges.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Transparency and honesty guide every interaction. We build trust through consistent, ethical business practices.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe in the power of teamwork, fostering partnerships with clients and within our team to achieve exceptional results.",
  },
  {
    icon: Zap,
    title: "Excellence",
    description: "Quality is non-negotiable. We deliver solutions that exceed expectations and stand the test of time.",
  },
  {
    icon: Heart,
    title: "Client Focus",
    description: "Your success is our priority. We listen, understand, and deliver solutions tailored to your unique needs.",
  },
  {
    icon: Rocket,
    title: "Growth Mindset",
    description: "We embrace continuous learning and improvement, staying ahead of industry trends to serve you better.",
  },
];

function CoreValues() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  
  return (
    <Section background="default" spacing="lg">
      {/* Section Header */}
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="text-center mb-16"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          // What We Stand For
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
          Our Core <span className="text-accent">Values</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          These principles guide everything we do, from how we work with clients to how we develop solutions.
        </p>
      </motion.div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {coreValues.map((value, index) => (
          <ValueCard key={value.title} value={value} index={index} />
        ))}
      </div>
    </Section>
  );
}

function ValueCard({ value, index }: { value: typeof coreValues[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.7"],
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={prefersReducedMotion ? {} : { opacity, y }}
      className="group bg-card-dark border border-white/5 rounded-2xl p-8 hover:border-accent/30 transition-all duration-300"
    >
      <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
        <value.icon className="w-7 h-7 text-accent" />
      </div>
      <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
        {value.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
    </motion.div>
  );
}

// ===========================================
// Team Preview Section
// ===========================================

function TeamPreview() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  
  return (
    <Section background="secondary" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="text-center"
      >
        <span className="text-gold text-sm font-medium tracking-wider uppercase mb-4 block">
          // The People Behind Our Success
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
          Meet Our <span className="text-accent">Team</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
          Our diverse team of experts brings together decades of experience in technology, 
          design, and business strategy.
        </p>
        <AnimatedButton href="/team" size="md">
          View Full Team
          <ArrowUpRight className="w-5 h-5 ml-2" />
        </AnimatedButton>
      </motion.div>
    </Section>
  );
}

// ===========================================
// CTA Section
// ===========================================

function AboutCTA() {
  const { ref, opacity, y, prefersReducedMotion } = useScrollAnimation();
  
  return (
    <Section background="default" spacing="lg">
      <motion.div
        ref={ref}
        style={prefersReducedMotion ? {} : { opacity, y }}
        className="relative bg-card-dark border border-white/5 rounded-3xl p-10 md:p-16 text-center overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Ready to Transform Your <span className="text-accent">Business</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Let&apos;s discuss how we can help you achieve your digital goals. 
            Our team is ready to turn your vision into reality.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatedButton href="/contact" size="lg">
              Start a Conversation
            </AnimatedButton>
            <AnimatedButton href="/projects" size="lg" variant="outline">
              View Our Work
            </AnimatedButton>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// ===========================================
// Main About Page
// ===========================================

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <MissionVision />
      <CompanyStats />
      <JourneyTimeline />
      <CoreValues />
      <TeamPreview />
      <AboutCTA />
    </main>
  );
}
