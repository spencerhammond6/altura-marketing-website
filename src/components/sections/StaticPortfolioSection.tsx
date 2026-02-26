"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import Container from "../ui/Container";
import { portfolioItems } from "@/lib/data";

function PortfolioCard({
  item,
  index,
}: {
  item: (typeof portfolioItems)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
    >
      {/* Image */}
      <div className="aspect-[4/5] relative overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Overlay with headline */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="text-sm font-semibold mb-1">{item.title}</div>
          <div className="text-xs opacity-90 italic line-clamp-2">
            &ldquo;{item.headline}&rdquo;
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h4 className="text-sm font-semibold text-[#1a1a1a] uppercase tracking-wide mb-3">
          The WHY Behind the Strategy:
        </h4>
        <ul className="space-y-2">
          {item.strategy.map((point, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[#666666]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mt-2 flex-shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function StaticPortfolioSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-[#f7f7f5]">
      <Container>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-6">
            See the Creative Strategy Come to Life
          </h2>
          <p className="text-lg text-[#666666] leading-relaxed">
            These static ads are real examples of how insight, intention, and
            execution come together. Each piece is designed to speak to a specific
            audience, highlight what matters most, and make the message feel
            natural, not forced.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <PortfolioCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
