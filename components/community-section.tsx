'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

interface CommunityImage {
  id: number;
  src: string;
  alt: string;
}

const initialImages: CommunityImage[] = [
  { id: 1, src: '/images/community/1.jpg', alt: 'User wearing glasses' },
  { id: 2, src: '/images/community/2.jpg', alt: 'User wearing glasses' },
  { id: 3, src: '/images/community/3.jpg', alt: 'User wearing glasses' },
  { id: 4, src: '/images/community/4.jpg', alt: 'User wearing glasses' },
];

export default function CommunitySection() {
  const [images, setImages] = useState<CommunityImage[]>(initialImages);
  const [selectedImage, setSelectedImage] = useState<CommunityImage | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImage: CommunityImage = {
          id: Date.now(),
          src: reader.result as string,
          alt: 'User uploaded image',
        };
        setImages((prev) => [...prev, newImage]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-bold text-white">Wild Stargazers Spotted</h2>
          <p className="mt-4 text-gray-400">shh don't scare them away...</p>
        </motion.div>

        {/* Upload Button */}
        <div className="mb-8 flex justify-center">
          <label className="cursor-pointer rounded-full border-2 border-white px-6 py-3 text-white transition-colors hover:bg-white hover:text-black">
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
            Upload Your Photo
          </label>
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="mb-4 cursor-pointer overflow-hidden rounded-lg"
              onClick={() => setSelectedImage(image)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={400}
                height={500}
                className="w-full transition-transform duration-500 hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <Image
            src={selectedImage.src}
            alt={selectedImage.alt}
            width={800}
            height={1000}
            className="max-h-[90vh] w-auto rounded-lg"
          />
        </div>
      )}
    </section>
  );
}