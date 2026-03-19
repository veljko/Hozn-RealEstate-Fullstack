"use client";

interface VideoPopupProps {
  isVideoOpen: boolean;
  setIsVideoOpen: (isOpen: boolean) => void;
  videoId?: string;
}

const VideoPopup = ({
  isVideoOpen,
  setIsVideoOpen,
  videoId = "bgMEvrd2E",
}: VideoPopupProps) => {
  if (!isVideoOpen) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
      onClick={() => setIsVideoOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div
        style={{ width: "min(960px, 95vw)", aspectRatio: "16 / 9", background: "#000", position: "relative" }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsVideoOpen(false)}
          style={{
            position: "absolute",
            top: -40,
            right: 0,
            color: "#fff",
            background: "transparent",
            border: "none",
            fontSize: 28,
          }}
          aria-label="Close video"
        >
          x
        </button>

        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title="Video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default VideoPopup;

