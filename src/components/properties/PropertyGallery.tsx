"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";

type GalleryImage = { id: string; url: string };

export function PropertyGallery({
  images,
  title,
}: {
  images: GalleryImage[];
  title: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: images.length > 1 });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  if (images.length === 0) {
    return (
      <div className="aspect-[16/10] w-full rounded-2xl bg-surface" />
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface">
        <div className="h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {images.map((image, i) => (
              <div key={image.id} className="relative h-full min-w-0 flex-[0_0_100%]">
                <Image
                  src={image.url}
                  alt={`${title} - foto ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {images.length > 1 ? (
          <>
            <CarouselArrow
              direction="left"
              onClick={() => emblaApi?.scrollPrev()}
            />
            <CarouselArrow
              direction="right"
              onClick={() => emblaApi?.scrollNext()}
            />
          </>
        ) : null}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Ver imágenes en pantalla completa"
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
        >
          <Expand className="h-4 w-4" />
        </button>

        <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground">
          {selectedIndex + 1} / {images.length}
        </span>
      </div>

      {images.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((image, i) => (
            <button
              key={image.id}
              type="button"
              onClick={() => scrollTo(i)}
              className={cn(
                "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition-all",
                i === selectedIndex ? "ring-accent" : "ring-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image src={image.url} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      {lightboxOpen ? (
        <Lightbox
          images={images}
          title={title}
          index={selectedIndex}
          onIndexChange={setSelectedIndex}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </div>
  );
}

function CarouselArrow({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "Foto anterior" : "Foto siguiente"}
      className={cn(
        "absolute top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100",
        direction === "left" ? "left-3" : "right-3",
      )}
    >
      {direction === "left" ? (
        <ChevronLeft className="h-5 w-5" />
      ) : (
        <ChevronRight className="h-5 w-5" />
      )}
    </button>
  );
}

function Lightbox({
  images,
  title,
  index,
  onIndexChange,
  onClose,
}: {
  images: GalleryImage[];
  title: string;
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const goNext = useCallback(
    () => onIndexChange((index + 1) % images.length),
    [index, images.length, onIndexChange],
  );
  const goPrev = useCallback(
    () => onIndexChange((index - 1 + images.length) % images.length),
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    }
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [goNext, goPrev, onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4">
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:text-white"
      >
        <X className="h-6 w-6" />
      </button>

      {images.length > 1 ? (
        <button
          type="button"
          onClick={goPrev}
          aria-label="Anterior"
          className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white/80 hover:text-white"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
      ) : null}

      <div className="relative h-full max-h-[80vh] w-full max-w-5xl">
        <Image
          src={images[index].url}
          alt={`${title} - foto ${index + 1}`}
          fill
          sizes="100vw"
          className="object-contain"
        />
      </div>

      {images.length > 1 ? (
        <button
          type="button"
          onClick={goNext}
          aria-label="Siguiente"
          className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white/80 hover:text-white"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      ) : null}

      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/70">
        {index + 1} / {images.length}
      </span>
    </div>
  );
}
