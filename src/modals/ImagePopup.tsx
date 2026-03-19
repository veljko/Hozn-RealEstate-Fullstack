"use client";

import { useEffect } from "react";
import Image from "next/image";

interface ImageItem {
  src: string;
}

interface DataType {
  images: ImageItem[];
  setIsOpen: (isOpen: boolean) => void;
  photoIndex: number;
  setPhotoIndex: (index: number) => void;
}

const ImagePopup = ({ images, setIsOpen, photoIndex, setPhotoIndex }: DataType) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
      if (event.key === "ArrowLeft") {
        setPhotoIndex((photoIndex + images.length - 1) % images.length);
      }
      if (event.key === "ArrowRight") {
        setPhotoIndex((photoIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [images.length, photoIndex, setIsOpen, setPhotoIndex]);

  if (!images.length) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0, 0, 0, 0.9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(false)}
        style={{ position: "absolute", top: 20, right: 20, color: "#fff", background: "transparent", border: "none", fontSize: 28 }}
        aria-label="Close"
      >
        x
      </button>

      <button
        type="button"
        onClick={() => setPhotoIndex((photoIndex + images.length - 1) % images.length)}
        style={{ position: "absolute", left: 20, color: "#fff", background: "transparent", border: "none", fontSize: 36 }}
        aria-label="Previous image"
      >
        ‹
      </button>

      <Image
        src={images[photoIndex].src}
        alt="Preview"
        width={1600}
        height={900}
        unoptimized
        style={{ width: "auto", maxWidth: "90vw", height: "auto", maxHeight: "85vh", objectFit: "contain" }}
      />

      <button
        type="button"
        onClick={() => setPhotoIndex((photoIndex + 1) % images.length)}
        style={{ position: "absolute", right: 20, color: "#fff", background: "transparent", border: "none", fontSize: 36 }}
        aria-label="Next image"
      >
        ›
      </button>
    </div>
  );
};

export default ImagePopup;
