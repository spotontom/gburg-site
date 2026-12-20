"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export default function GalleryCarousel({ title = "Photo Gallery", images = [] }) {
  const track = useRef(null);
  const thumbs = useRef(null);
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [photo, setPhoto] = useState(null);
  const [zoom, setZoom] = useState(false);
  const photos = images.filter(item => item.type !== "video");
  const current = images[index];
  if (!current) return null;

  function syncSlide() {
    const el = track.current;
    const slide = Math.round(el.scrollLeft / el.clientWidth);
    if (!images[slide] || slide === index) return;
    el.children[index].querySelector("video")?.pause();
    setIndex(slide);
    const strip = thumbs.current;
    const thumb = strip.children[slide];
    strip.scrollLeft = thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
  }

  function goTo(i, instant = false) {
    const el = track.current;
    const slide = el.children[i];
    if (slide) el.scrollTo({ left: slide.offsetLeft, behavior: instant ? "instant" : "smooth" });
  }

  function showPhoto(item) {
    setZoom(false);
    setPhoto(item);
    if (!dialog.current.open) dialog.current.showModal();
  }

  function navigate(step) {
    if (!photo) return goTo(index + step);
    showPhoto(photos[(photos.indexOf(photo) + step + photos.length) % photos.length]);
  }

  function handleKey(event) {
    if (event.target.tagName === "VIDEO" || zoom) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      navigate(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <section className="home-gallery" aria-label={title} onKeyDown={handleKey}>
      <div className="home-section-head">
        <h2>{title}</h2>
        <p>Watch the tour or select a photo to see it full screen.</p>
      </div>
      <div className="gallery-shell">
        <div className="gallery-track" ref={track} onScroll={syncSlide}>
          {images.map((item, i) => (
            <div className="gallery-slide" key={item.src} inert={i !== index}>
              {item.type === "video" ? (
                <div className="gallery-video" style={{ "--poster": `url("${item.poster}")` }}>
                  <video className="gallery-media" src={item.src} poster={item.poster}
                    aria-label={item.caption} controls playsInline preload="none" />
                </div>
              ) : (
                <button className="gallery-media" type="button" onClick={() => showPhoto(item)}
                  aria-label={`Enlarge ${item.caption}`}>
                  <Image src={item.src} alt={item.alt || item.caption} fill
                    sizes="(max-width: 1065px) 92vw, 980px" style={{ objectFit: "cover" }} />
                  <span>⤢ Expand</span>
                </button>
              )}
            </div>
          ))}
        </div>
        <button className="gallery-nav prev" type="button" onClick={() => navigate(-1)}
          disabled={!index} aria-label="Previous slide">‹</button>
        <button className="gallery-nav next" type="button" onClick={() => navigate(1)}
          disabled={index === images.length - 1} aria-label="Next slide">›</button>
      </div>
      <div className="gallery-summary" aria-live="polite">
        <strong>{current.caption}</strong><span>{index + 1} / {images.length}</span>
      </div>
      <div className="gallery-thumbs" ref={thumbs}>
        {images.map((item, i) => (
          <button key={item.src} type="button" aria-label={`Show ${item.caption}`}
            aria-current={index === i ? "true" : undefined} onClick={() => goTo(i, true)}>
            <Image src={item.poster || item.src} alt="" fill sizes="96px" style={{ objectFit: "cover" }} />
            {item.type === "video" && <span>▶</span>}
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="gallery-viewer" aria-label="Full screen photos"
        onClose={() => {
          goTo(images.indexOf(photo), true);
          setPhoto(null);
          setZoom(false);
        }}>
        <div className="gallery-toolbar">
          <button type="button" onClick={() => dialog.current.close()}>Close</button>
          <button type="button" onClick={() => setZoom(!zoom)}>{zoom ? "Fit photo" : "Zoom in"}</button>
        </div>
        {photo && (
          <>
            <div className="gallery-pan" key={photo.src}>
              <div className={zoom ? "zoomed" : ""}>
                <Image src={photo.src} alt={photo.alt || photo.caption} fill sizes="100vw"
                  style={{ objectFit: "contain" }} />
              </div>
            </div>
            <div className="gallery-toolbar">
              <button type="button" aria-label="Previous photo" onClick={() => navigate(-1)}>‹</button>
              <span aria-live="polite">{photo.caption} · {photos.indexOf(photo) + 1} / {photos.length}</span>
              <button type="button" aria-label="Next photo" onClick={() => navigate(1)}>›</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
