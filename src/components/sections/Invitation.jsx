import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Invitation() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        ".invitation-content",
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
      );
    }, rootRef);

    return () => context.revert();
  }, []);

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
      <div className="invitation-content">

        <h1
          className="
            font-display
            text-5xl
            font-light
            leading-none
            tracking-[-0.04em]
          "
        >
          Adam & Hawa
        </h1>

        <p className="mt-6 max-w-[300px] text-sm leading-6 text-stone-600">
          Dengan penuh kebahagiaan, kami mengundang
          Anda untuk hadir di hari istimewa kami.
        </p>

        <p
          className="
            mt-8
            text-[11px]
            font-medium
            uppercase
            tracking-[0.18em]
            text-stone-500
          "
        >
          12 December 2026
        </p>

      </div>
    </div>
  );
}