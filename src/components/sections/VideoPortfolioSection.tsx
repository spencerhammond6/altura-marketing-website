"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play, Pause } from "lucide-react";
import Container from "../ui/Container";
import { videoPortfolioItems } from "@/lib/data";

function VideoCard({
  item,
  index,
}: {
  item: (typeof videoPortfolioItems)[0];
  index: number;
}) {
  const ref = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200"
    >
      <div className="aspect-[9/16] bg-[#1a1a1a] relative">
        {/* Video Element */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          poster={item.poster}
          preload="metadata"
          playsInline
          onEnded={handleVideoEnd}
        >
          <source src={item.video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Play/Pause Overlay */}
        <button
          onClick={togglePlay}
          className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-200 ${
            isPlaying ? "opacity-0 hover:opacity-100" : "opacity-100"
          }`}
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center transition-transform duration-200 hover:scale-110">
            {isPlaying ? (
              <Pause className="w-6 h-6 text-[#1a1a1a]" />
            ) : (
              <Play className="w-6 h-6 text-[#1a1a1a] ml-1" />
            )}
          </div>
        </button>

        {/* Video Title */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
          <p className="text-white text-sm font-medium">{item.title}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function VideoPortfolioSection() {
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-6">
            Video Ad Portfolio
          </h2>
          <p className="text-lg text-[#666666] leading-relaxed">
            Sometimes the UGC comes back less than ideal. Sometimes all you have
            are still images from a recent shoot. This portfolio highlights how
            creative strategy and thoughtful editing can transform what you have
            into video ads that actually work.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {videoPortfolioItems.map((item, index) => (
            <VideoCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
