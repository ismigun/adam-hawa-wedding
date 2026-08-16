import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

const photos = [
  {
    src: "/images/couple.png",
    alt: "Adam dan Hawa",
  },
  {
    src: "/images/couple.png",
    alt: "Adam dan Hawa",
  },
  {
    src: "/images/couple.png",
    alt: "Adam dan Hawa",
  },
  {
    src: "/images/couple.png",
    alt: "Adam dan Hawa",
  },
];

// ========================================
// AUTO PLAY
// ========================================

const AUTO_PLAY_DURATION = 5000;

export default function Gallery() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  // ========================================
  // TOUCH
  // ========================================

  const touchStartX = useRef(0);
  const touchCurrentX = useRef(0);
  const isDragging = useRef(false);

  // ========================================
  // AUTO PLAY
  // ========================================

  const autoPlayRef = useRef(null);

  // ========================================
  // ENTRANCE ANIMATION
  // ========================================

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .fromTo(
          ".gallery-title",
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
        )

        .fromTo(
          ".gallery-intro",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.4",
        )

        .fromTo(
          ".gallery-frame",
          {
            opacity: 0,
            y: 25,
            rotation: -2,
          },
          {
            opacity: 1,
            y: 0,
            rotation: 0,
            duration: 0.9,
          },
          "-=0.3",
        )

        .fromTo(
          ".gallery-indicators",
          {
            opacity: 0,
            y: 10,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
          },
          "-=0.4",
        );
    }, rootRef);

    return () => {
      context.revert();
    };
  }, []);

  // ========================================
  // MOVE TRACK
  // ========================================

  const moveToSlide = (index, animate = true) => {
    if (!trackRef.current) return;

    const targetX = `-${index * 100}%`;

    if (animate) {
      gsap.to(trackRef.current, {
        x: targetX,
        duration: 0.7,
        ease: "power3.inOut",
      });
    } else {
      gsap.set(trackRef.current, {
        x: targetX,
      });
    }

    setActiveIndex(index);
  };

  // ========================================
  // NEXT
  // ========================================

  const nextPhoto = () => {
    const nextIndex =
      activeIndex === photos.length - 1
        ? 0
        : activeIndex + 1;

    moveToSlide(nextIndex);
    resetAutoPlay();
  };

  // ========================================
  // PREVIOUS
  // ========================================

  const previousPhoto = () => {
    const previousIndex =
      activeIndex === 0
        ? photos.length - 1
        : activeIndex - 1;

    moveToSlide(previousIndex);
    resetAutoPlay();
  };

  // ========================================
  // AUTO PLAY
  // ========================================

  const startAutoPlay = () => {
    clearInterval(autoPlayRef.current);

    autoPlayRef.current = setInterval(() => {
      setActiveIndex((currentIndex) => {
        const nextIndex =
          currentIndex === photos.length - 1
            ? 0
            : currentIndex + 1;

        if (trackRef.current) {
          gsap.to(trackRef.current, {
            x: `-${nextIndex * 100}%`,
            duration: 0.7,
            ease: "power3.inOut",
          });
        }

        return nextIndex;
      });
    }, AUTO_PLAY_DURATION);
  };

  const resetAutoPlay = () => {
    startAutoPlay();
  };

  // ========================================
  // START AUTO PLAY
  // ========================================

  useLayoutEffect(() => {
    startAutoPlay();

    return () => {
      clearInterval(autoPlayRef.current);
    };
  }, []);

  // ========================================
  // TOUCH START
  // ========================================

  const handleTouchStart = (event) => {
    const touch = event.touches[0];

    touchStartX.current = touch.clientX;
    touchCurrentX.current = touch.clientX;

    isDragging.current = true;

    clearInterval(autoPlayRef.current);

    if (trackRef.current) {
      gsap.killTweensOf(trackRef.current);
    }
  };

  // ========================================
  // TOUCH MOVE
  // ========================================

  const handleTouchMove = (event) => {
    if (!isDragging.current) return;

    const touch = event.touches[0];

    touchCurrentX.current = touch.clientX;

    const deltaX =
      touchCurrentX.current - touchStartX.current;

    const containerWidth =
      event.currentTarget.offsetWidth;

    if (!trackRef.current) return;

    const baseX =
      -(activeIndex * containerWidth);

    const dragX =
      baseX + deltaX;

    gsap.set(trackRef.current, {
      x: dragX,
    });
  };

  // ========================================
  // TOUCH END
  // ========================================

  const handleTouchEnd = () => {
    if (!isDragging.current) return;

    isDragging.current = false;

    const deltaX =
      touchCurrentX.current -
      touchStartX.current;

    const threshold = 50;

    if (Math.abs(deltaX) > threshold) {
      if (deltaX < 0) {
        const nextIndex =
          activeIndex === photos.length - 1
            ? 0
            : activeIndex + 1;

        moveToSlide(nextIndex);
      } else {
        const previousIndex =
          activeIndex === 0
            ? photos.length - 1
            : activeIndex - 1;

        moveToSlide(previousIndex);
      }
    } else {
      // Snap kembali ke posisi semula
      moveToSlide(activeIndex);
    }

    resetAutoPlay();
  };

  // ========================================
  // KEYBOARD
  // ========================================

  useLayoutEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        nextPhoto();
      }

      if (event.key === "ArrowLeft") {
        previousPhoto();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [activeIndex]);

  // ========================================
  // RENDER
  // ========================================

  return (
    <div
      ref={rootRef}
      className="
        flex
        h-full
        w-full
        items-center
        px-6
      "
    >
      <main className="w-full">

        {/* ======================================== */}
        {/* TITLE */}
        {/* ======================================== */}

        <h1
          className="
            gallery-title
            font-display
            text-5xl
            font-light
            leading-[0.95]
            tracking-[-0.04em]
          "
        >
          Moments
          <br />
          together.
        </h1>


        {/* ======================================== */}
        {/* INTRO */}
        {/* ======================================== */}

        <p
          className="
            gallery-intro
            mt-6
            max-w-[280px]
            text-sm
            leading-6
            text-stone-600
          "
        >
          Beberapa momen yang menjadi bagian
          dari perjalanan kami.
        </p>


        {/* ======================================== */}
        {/* PHOTO FRAME */}
        {/* ======================================== */}

        <div className="gallery-frame mt-8">

          <div
            className="
              mx-auto
              w-full
              max-w-[340px]
              select-none
            "
          >

            {/* ======================================== */}
            {/* INSTANT CAMERA FRAME */}
            {/* ======================================== */}

            <div
              className="
                bg-white
                p-3
                pb-12
                shadow-[0_8px_30px_rgba(0,0,0,0.08)]
              "
            >

              {/* ======================================== */}
              {/* VIEWPORT */}
              {/* ======================================== */}

              <div
                className="
                  aspect-[4/5]
                  w-full
                  overflow-hidden
                  bg-stone-200
                  touch-pan-y
                "
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >

                {/* ======================================== */}
                {/* HORIZONTAL TRACK */}
                {/* ======================================== */}

                <div
                  ref={trackRef}
                  className="
                    flex
                    h-full
                    w-full
                    will-change-transform
                  "
                >

                  {photos.map((photo, index) => (
                    <div
                      key={`${photo.src}-${index}`}
                      className="
                        h-full
                        w-full
                        shrink-0
                      "
                    >

                      <img
                        src={photo.src}
                        alt={photo.alt}
                        draggable="false"
                        className="
                          h-full
                          w-full
                          object-cover
                          pointer-events-none
                        "
                      />

                    </div>
                  ))}

                </div>

              </div>

            </div>


            {/* ======================================== */}
            {/* PHOTO NUMBER */}
            {/* ======================================== */}

            <p
              className="
                pointer-events-none
                relative
                -mt-8
                text-center
                font-mono
                text-[9px]
                tracking-[0.12em]
                text-stone-400
              "
            >
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(photos.length).padStart(2, "0")}
            </p>

          </div>

        </div>


        {/* ======================================== */}
        {/* INDICATORS */}
        {/* ======================================== */}

        <div
          className="
            gallery-indicators
            mt-5
            flex
            items-center
            justify-center
          "
        >

          {photos.map((photo, index) => (
            <button
              key={`indicator-${index}`}
              type="button"
              aria-label={`Foto ${index + 1}`}
              aria-current={
                activeIndex === index
                  ? "true"
                  : undefined
              }
              onClick={() => {
                moveToSlide(index);
                resetAutoPlay();
              }}
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
              "
            >

              <span
                className={`
                  block
                  rounded-full
                  transition-all
                  duration-300
                  ${
                    activeIndex === index
                      ? "h-1.5 w-1.5 bg-stone-900"
                      : "h-1 w-1 bg-stone-400"
                  }
                `}
              />

            </button>
          ))}

        </div>

      </main>
    </div>
  );
}