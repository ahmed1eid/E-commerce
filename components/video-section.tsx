'use client';

import { motion } from 'framer-motion';

export default function VideoSection() {
  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-video overflow-hidden rounded-2xl"
        >
          <iframe
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=0&mute=1"
            title="Product Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}