import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function RSVP() {
  const rootRef = useRef(null);

  // ========================================
  // RSVP ENTRANCE
  // ========================================

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline

        // ========================================
        // TITLE
        // ========================================

        .fromTo(
          ".rsvp-title",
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

        // ========================================
        // DESCRIPTION
        // ========================================

        .fromTo(
          ".rsvp-description",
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

        // ========================================
        // FORM
        // ========================================

        .fromTo(
          ".rsvp-form",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.3",
        );
    }, rootRef);

    return () => {
      context.revert();
    };
  }, []);

  // ========================================
  // SUBMIT
  // ========================================

  const handleSubmit = (event) => {
    event.preventDefault();

    // Dummy sementara.
    // Nanti kita sambungkan ke backend / Supabase.

    console.log("RSVP submitted");
  };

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
            rsvp-title
            font-display
            text-5xl
            font-light
            leading-[0.95]
            tracking-[-0.04em]
          "
        >
          Will you
          <br />
          join us?
        </h1>


        {/* ======================================== */}
        {/* DESCRIPTION */}
        {/* ======================================== */}

        <p
          className="
            rsvp-description
            mt-7
            max-w-[300px]
            text-sm
            leading-6
            text-stone-600
          "
        >
          Kehadiran Anda akan menjadi bagian
          dari kebahagiaan kami.
        </p>


        {/* ======================================== */}
        {/* FORM */}
        {/* ======================================== */}

        <form
          onSubmit={handleSubmit}
          className="
            rsvp-form
            mt-10
            space-y-8
          "
        >

          {/* ======================================== */}
          {/* NAME */}
          {/* ======================================== */}

          <div>

            <label
              htmlFor="guest-name"
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.18em]
                text-stone-500
              "
            >
              Your Name
            </label>

            <input
              id="guest-name"
              name="name"
              type="text"
              placeholder="Nama Anda"
              className="
                mt-3
                w-full
                border-b
                border-stone-300
                bg-transparent
                pb-3
                text-sm
                outline-none
                placeholder:text-stone-400
                focus:border-stone-900
              "
            />

          </div>


          {/* ======================================== */}
          {/* ATTENDANCE */}
          {/* ======================================== */}

          <div>

            <p
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.18em]
                text-stone-500
              "
            >
              Attendance
            </p>

            <div className="mt-4 space-y-3">

              {/* WILL ATTEND */}

              <label
                className="
                  flex
                  cursor-pointer
                  items-center
                  justify-between
                  border-b
                  border-stone-300
                  pb-3
                "
              >

                <span className="text-sm">
                  I will attend
                </span>

                <input
                  type="radio"
                  name="attendance"
                  value="attending"
                  defaultChecked
                  className="
                    h-4
                    w-4
                    accent-stone-900
                  "
                />

              </label>


              {/* CANNOT ATTEND */}

              <label
                className="
                  flex
                  cursor-pointer
                  items-center
                  justify-between
                  border-b
                  border-stone-300
                  pb-3
                "
              >

                <span className="text-sm">
                  I can't attend
                </span>

                <input
                  type="radio"
                  name="attendance"
                  value="not-attending"
                  className="
                    h-4
                    w-4
                    accent-stone-900
                  "
                />

              </label>

            </div>

          </div>


          {/* ======================================== */}
          {/* SUBMIT */}
          {/* ======================================== */}

          <button
            type="submit"
            className="
              flex
              w-full
              items-center
              justify-between
              border-b
              border-stone-900
              pb-3
              text-left
            "
          >

            <span
              className="
                text-[11px]
                font-medium
                uppercase
                tracking-[0.18em]
              "
            >
              Send RSVP
            </span>

            <span
              className="
                text-lg
                font-light
                leading-none
              "
              aria-hidden="true"
            >
              →
            </span>

          </button>

        </form>

      </main>
    </div>
  );
}