"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!showModal) return;

      if (e.key === "Escape") {
        setShowModal(false);
        setSelectedImage(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedImage((prev) =>
          prev !== null
            ? (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
            : 0
        );
      } else if (e.key === "ArrowRight") {
        setSelectedImage((prev) =>
          prev !== null ? (prev + 1) % GALLERY_IMAGES.length : 0
        );
      }
    },
    [showModal]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const openModal = (index: number = 0) => {
    setSelectedImage(index);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedImage(null);
  };

  return (
    <section id="gallery" className="py-12 bg-white border-t border-[#EBEBEB]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-[#222222]">Photo tour</h2>
          <button
            onClick={() => openModal(0)}
            className="text-sm font-medium underline hover:no-underline"
          >
            Show all photos
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-4 gap-2 h-[400px] rounded-xl overflow-hidden">
          {/* Main Image */}
          <div
            className="col-span-2 row-span-2 cursor-pointer overflow-hidden"
            onClick={() => openModal(0)}
          >
            <img
              src={GALLERY_IMAGES[0].src}
              alt={GALLERY_IMAGES[0].alt}
              className="w-full h-full object-cover hover:brightness-95 transition-all"
            />
          </div>

          {/* Other Images */}
          {GALLERY_IMAGES.slice(1, 5).map((image, index) => (
            <div
              key={image.id}
              className="cursor-pointer overflow-hidden"
              onClick={() => openModal(index + 1)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover hover:brightness-95 transition-all"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Full Gallery Modal */}
      {showModal && selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeModal}
        >
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="absolute top-4 left-4 text-white hover:bg-white/10 p-2 rounded-full transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white text-sm font-medium">
            {selectedImage + 1} / {GALLERY_IMAGES.length}
          </div>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(
                (selectedImage - 1 + GALLERY_IMAGES.length) %
                  GALLERY_IMAGES.length
              );
            }}
            className="absolute left-4 text-white hover:bg-white/10 p-3 rounded-full transition-colors"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((selectedImage + 1) % GALLERY_IMAGES.length);
            }}
            className="absolute right-4 text-white hover:bg-white/10 p-3 rounded-full transition-colors"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Image */}
          <img
            src={GALLERY_IMAGES[selectedImage].src}
            alt={GALLERY_IMAGES[selectedImage].alt}
            className="max-w-[90vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Thumbnails */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-[90vw] p-2">
            {GALLERY_IMAGES.map((image, index) => (
              <button
                key={image.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(index);
                }}
                className={`w-16 h-12 rounded-md overflow-hidden flex-shrink-0 transition-all ${
                  index === selectedImage
                    ? "ring-2 ring-white opacity-100"
                    : "opacity-50 hover:opacity-75"
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
