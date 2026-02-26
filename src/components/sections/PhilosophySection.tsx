"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { heroImages } from "@/lib/data";

export default function PhilosophySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight">
              It&apos;s about understanding people...{" "}
              <span className="text-[#666666]">not just platforms.</span>
            </h2>

            <p className="mt-8 text-lg text-[#666666] leading-relaxed">
              I focus on uncovering what your audience actually cares about, then
              shaping creative and messaging that feels natural, emotional, and
              aligned with how they think and buy. When strategy leads, performance
              follows.
            </p>

            <div className="mt-10">
              <Button variant="secondary">See My Portfolio</Button>
            </div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="border border-[#e8e8e6] overflow-hidden rounded-lg">
                <div className="aspect-[4/3] relative">
                  <Image
                    src={heroImages.philosophy}
                    alt="Annalise Hart - Marketing Strategist at work"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
