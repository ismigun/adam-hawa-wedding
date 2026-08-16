import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import Opening from "./sections/Opening";
import Invitation from "./sections/Invitation";
import Couple from "./sections/Couple";
import Story from "./sections/Story";
import Event from "./sections/Event";
import Gallery from "./sections/Gallery";
import RSVP from "./sections/RSVP";
import Wishes from "./sections/Wishes";
import Gift from "./sections/Gift";
import Closing from "./sections/Closing";

const sections = [
  {
    id: "opening",
    label: "The Wedding",
    component: Opening,
  },
  {
    id: "invitation",
    label: "The Invitation",
    component: Invitation,
  },
  {
    id: "couple",
    label: "The Couple",
    component: Couple,
  },
    {
    id: "story",
    label: "The Story",
    component: Story,
  },
    {
    id: "event",
    label: "The Event",
    component: Event,
  },
    {
    id: "gallery",
    label: "The Gallery",
    component: Gallery,
  },
    {
    id: "rsvp",
    label: "The RSVP",
    component: RSVP,
  },
    {
    id: "wishes",
    label: "The Wishes",
    component: Wishes,
  },
   {
    id: "gift",
    label: "The Gift",
    component: Gift,
  },
  {
    id: "closing",
    label: "The Beginning",
    component: Closing,
  }
];

export default function WeddingApp() {
  const [activeIndex, setActiveIndex] = useState(0);

  const canvasRef = useRef(null);
  const contentRef = useRef(null);

  const isTransitioning = useRef(false);

  const currentSection = sections[activeIndex];

  // ========================================
  // INITIAL CANVAS
  // ========================================

  useEffect(() => {
    gsap.set(contentRef.current, {
      opacity: 1,
    });
  }, []);

  // ========================================
  // CHANGE SECTION
  // ========================================

  const goToSection = (nextIndex) => {
    if (isTransitioning.current) return;

    if (nextIndex < 0 || nextIndex >= sections.length) return;

    if (nextIndex === activeIndex) return;

    isTransitioning.current = true;

    const direction = nextIndex > activeIndex ? 1 : -1;

    const timeline = gsap.timeline({
      defaults: {
        ease: "power3.inOut",
      },

      onComplete: () => {
        setActiveIndex(nextIndex);
        isTransitioning.current = false;
      },
    });

    // ========================================
    // CURRENT SECTION EXIT
    // ========================================

    timeline.to(contentRef.current, {
      opacity: 0,
      y: -12 * direction,
      duration: 0.45,
    });

    // ========================================
    // CHANGE CONTENT
    // ========================================

    timeline.call(() => {
      setActiveIndex(nextIndex);
    });

    // ========================================
    // NEW SECTION ENTER
    // ========================================

    timeline.set(contentRef.current, {
      opacity: 0,
      y: 20 * direction,
    });

    timeline.to(contentRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: "power3.out",
    });
  };

  // ========================================
  // NAVIGATION
  // ========================================

  const goNext = () => {
    goToSection(activeIndex + 1);
  };

  const goBack = () => {
    goToSection(activeIndex - 1);
  };

  // ========================================
  // CURRENT COMPONENT
  // ========================================

  const SectionComponent = currentSection.component;

  return (
    <main className="flex min-h-svh w-full justify-center">

      {/* ======================================== */}
      {/* MOBILE CANVAS */}
      {/* ======================================== */}

      <section
        ref={canvasRef}
        className="
          relative
          flex
          min-h-svh
          w-full
          max-w-[430px]
          flex-col
          overflow-hidden
          bg-stone-100
          text-stone-900
        "
      >

        {/* ======================================== */}
        {/* HEADER */}
        {/* ======================================== */}

        <header className="shrink-0 px-6 pt-10">

          <p
            className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.18em]
              text-stone-500
            "
          >
            {currentSection.label}
          </p>

        </header>


        {/* ======================================== */}
        {/* SECTION CANVAS */}
        {/* ======================================== */}

        <div
          ref={contentRef}
          className="
            min-h-0
            flex-1
            overflow-hidden
          "
        >
          <SectionComponent />
        </div>


        {/* ======================================== */}
        {/* NAVIGATION */}
        {/* ======================================== */}

        <footer
          className="
            flex
            shrink-0
            items-center
            justify-between
            px-6
            pb-8
            pt-8
          "
        >

          {/* BACK */}

          <button
            type="button"
            onClick={goBack}
            disabled={activeIndex === 0}
            className="
              text-[11px]
              font-medium
              uppercase
              tracking-[0.18em]
              disabled:opacity-30
            "
          >
            ← Back
          </button>


          {/* NEXT */}

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === sections.length - 1}
            className="
              text-[11px]
              font-medium
              uppercase
              tracking-[0.18em]
              disabled:opacity-30
            "
          >
            Next →
          </button>

        </footer>

      </section>

    </main>
  );
}