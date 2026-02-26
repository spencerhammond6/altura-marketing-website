"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import { services } from "@/lib/data";

function ServiceCard({
  item,
  index,
}: {
  item: (typeof services)[0];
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
      className="text-center"
    >
      <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">{item.title}</h3>
      <p className="text-[#666666] leading-relaxed mb-6">{item.description}</p>
      <Link
        href={item.href}
        className="relative inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] group"
      >
        <span className="relative">
          Learn more
          <span className="absolute bottom-0 left-0 w-0 h-px bg-[#1a1a1a] transition-all duration-300 group-hover:w-full" />
        </span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}

export default function ServicesSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-white">
      <Container>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#999999] mb-4 block">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-6">
            Services
          </h2>
          <p className="text-lg text-[#666666] leading-relaxed">
            Altura Marketing offers strategic marketing support for brands that
            want clarity, stronger creative, and measurable growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {services.map((item, index) => (
            <ServiceCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
