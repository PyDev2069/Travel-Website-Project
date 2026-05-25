import { useState, useEffect, useCallback } from "react";
import "../styles/home.scss";

// ─── Slide data ────────────────────────────────────────────────────────────
// Using Unsplash Source URLs — free, no API key needed.
// To swap in your own photo: replace the `url` with any image path/URL.
// Keep the same object shape: { url, location, tagline }

const SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=1600&q=80",
    location: "Rajasthan, India",
    tagline: "Where palaces whisper ancient stories",
  },
  {
    url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1600&q=80",
    location: "Paris, France",
    tagline: "Every corner of Europe holds a masterpiece",
  },
  {
    url: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1600&q=80",
    location: "Serengeti, Africa",
    tagline: "The wild calls — are you listening?",
  },
  {
    url: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=80",
    location: "Varanasi, India",
    tagline: "Spirituality flows through every ghāt",
  },
  {
    url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1600&q=80",
    location: "Swiss Alps, Europe",
    tagline: "Above the clouds, life feels limitless",
  },
  {
    url: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1600&q=80",
    location: "Maasai Mara, Kenya",
    tagline: "Witness nature at its most raw and beautiful",
  },
  {
    url: "https://images.unsplash.com/photo-1470004914212-05527e49370b?w=1600&q=80",
    location: "Santorini, Greece",
    tagline: "Blue domes, golden sunsets, timeless magic",
  },
  {
    url: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1600&q=80",
    location: "Kerala, India",
    tagline: "God's own country, at every turn",
  },
];

const AUTOPLAY_DELAY = 4500; // ms between auto-slides

function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  // ── Navigate to a specific slide with a brief lock to prevent
  //    rapid-clicking through transitions mid-animation
  const goTo = useCallback(
    (index) => {
      if (animating) return;
      setAnimating(true);
      setCurrent((index + SLIDES.length) % SLIDES.length);
      setTimeout(() => setAnimating(false), 700); // matches CSS transition duration
    },
    [animating]
  );

  const prev = () => goTo(current - 1);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  // ── Autoplay
  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_DELAY);
    return () => clearInterval(timer); // cleanup on unmount
  }, [next]);

  return (
    <section className="slider">
      {/* ── Slides ── */}
      <div className="slider__track">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`slider__slide ${i === current ? "slider__slide--active" : ""}`}
            style={{ backgroundImage: `url(${slide.url})` }}
            aria-hidden={i !== current}
          >
            {/* Dark gradient overlay so text is always readable */}
            <div className="slider__overlay" />

            {/* Caption */}
            <div className={`slider__caption ${i === current ? "slider__caption--visible" : ""}`}>
              <span className="slider__location">📍 {slide.location}</span>
              <h2 className="slider__tagline">{slide.tagline}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* ── Prev / Next arrows ── */}
      <button
        className="slider__arrow slider__arrow--left"
        onClick={prev}
        aria-label="Previous slide"
      >
        &#8249;
      </button>
      <button
        className="slider__arrow slider__arrow--right"
        onClick={next}
        aria-label="Next slide"
      >
        &#8250;
      </button>

      {/* ── Dot indicators ── */}
      <div className="slider__dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`slider__dot ${i === current ? "slider__dot--active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default ImageSlider;