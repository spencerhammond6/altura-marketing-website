"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { heroImages } from "@/lib/data";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 bg-[#f7f7f5] overflow-hidden">
      {/* Mountain Silhouette Background - Multiple Layers for Depth */}

      {/* Back layer - distant mountains */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[60%] opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1400 400' preserveAspectRatio='none'%3E%3Cpath fill='%231a1a1a' d='M0,400 L0,280 L100,220 L200,260 L350,180 L500,240 L650,140 L800,200 L950,120 L1100,180 L1250,100 L1400,160 L1400,400 Z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom center",
          backgroundSize: "100% 100%",
        }}
      />

      {/* Middle layer - mid-ground mountains */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[45%] opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1400 300' preserveAspectRatio='none'%3E%3Cpath fill='%231a1a1a' d='M0,300 L0,200 L150,140 L300,180 L450,80 L600,150 L750,60 L900,130 L1050,40 L1200,110 L1350,70 L1400,90 L1400,300 Z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom center",
          backgroundSize: "100% 100%",
        }}
      />

      {/* Front layer - foreground mountains */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[30%] opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1400 200' preserveAspectRatio='none'%3E%3Cpath fill='%231a1a1a' d='M0,200 L0,120 L200,60 L400,100 L600,30 L800,80 L1000,20 L1200,70 L1400,40 L1400,200 Z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom center",
          backgroundSize: "100% 100%",
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column - Brand Image */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="border-2 border-[#1a1a1a] bg-white">
                <Image
                  src={heroImages.brand}
                  alt="Altura Marketing - Taking Your Business to New Heights"
                  width={974}
                  height={1226}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] leading-[1.1] tracking-tight">
              Where Strategy Meets Creative That Converts
            </h1>

            <p className="mt-8 text-lg text-[#666666] leading-relaxed max-w-xl">
              Altura Marketing is a growth-focused marketing studio specializing
              in paid advertising and organic social strategy. We help brands turn
              attention into measurable results through intentional creative and
              data-driven execution.
            </p>

            <div className="mt-10">
              <Button size="lg">Let&apos;s Chat</Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
