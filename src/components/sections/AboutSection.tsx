"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { FadeIn, SlideIn, StaggerContainer } from "@/components/animations";

// ===========================================
// About Section - Matching Tekmino Design
// ===========================================

export function AboutSection() {
  return (
    <Section id="about" spacing="lg" withGradient>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left Column - Image */}
        <SlideIn direction="left">
          <div className="relative">
            {/* Main Image */}
            <motion.div
              className="relative rounded-2xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <div className="aspect-4/3 relative bg-secondary rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/images/about/about-img-1.webp"
                  alt="About Tech Field Solution"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover"
                />
              </div>

              {/* Decorative Border */}
              <div className="absolute -inset-4 border-2 border-accent/20 rounded-3xl -z-10" />
            </motion.div>

            {/* Experience Badge */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-accent text-background rounded-2xl p-6 shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl font-heading font-bold">5+</div>
              <div className="text-sm font-medium">Years of Excellence</div>
            </motion.div>
          </div>
        </SlideIn>

        {/* Right Column - Content */}
        <div>
          <FadeIn>
            <span className="inline-block text-accent text-sm font-medium tracking-wider uppercase mb-4">
              About Us
            </span>
          </FadeIn>

          <SlideIn direction="up" delay={0.1}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              We Build Digital Products That{" "}
              <span className="text-accent">Make an Impact</span>
            </h2>
          </SlideIn>

          <SlideIn direction="up" delay={0.2}>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Tech Field Solution is a forward-thinking technology company dedicated 
              to delivering innovative digital solutions. We combine cutting-edge 
              technology with creative expertise to help businesses thrive in the 
              digital landscape.
            </p>
          </SlideIn>

          {/* Features List */}
          <StaggerContainer className="space-y-4 mb-10" staggerDelay={0.1}>
            {features.map((feature, index) => (
              <SlideIn key={feature} direction="up" delay={0.3 + index * 0.1}>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              </SlideIn>
            ))}
          </StaggerContainer>

          {/* CTA */}
          <SlideIn direction="up" delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/about">
                  Learn More About Us
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/team">Meet Our Team</Link>
              </Button>
            </div>
          </SlideIn>
        </div>
      </div>
    </Section>
  );
}

// ===========================================
// Features Data
// ===========================================

const features = [
  "Expert team of developers, designers, and strategists",
  "Agile methodology for faster delivery and flexibility",
  "24/7 support and maintenance for all projects",
  "Proven track record with 150+ successful projects",
];

export default AboutSection;
