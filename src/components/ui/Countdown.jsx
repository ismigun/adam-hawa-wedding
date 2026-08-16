import { useEffect, useState } from "react";

function calculateTimeRemaining(targetDate) {
  if (!targetDate) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const target = new Date(targetDate).getTime();
  const now = Date.now();

  const difference = target - now;

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(
      difference / (1000 * 60 * 60 * 24),
    ),

    hours: Math.floor(
      (difference / (1000 * 60 * 60)) % 24,
    ),

    minutes: Math.floor(
      (difference / (1000 * 60)) % 60,
    ),

    seconds: Math.floor(
      (difference / 1000) % 60,
    ),
  };
}

function pad(value) {
  return String(value).padStart(2, "0");
}

export default function Countdown({ event }) {
  // ========================================
  // TARGET DATE
  // ========================================

  const targetDate = event?.date;


  // ========================================
  // STATE
  // ========================================

  const [time, setTime] = useState(() =>
    calculateTimeRemaining(targetDate),
  );


  // ========================================
  // TIMER
  // ========================================

  useEffect(() => {
    // Tidak ada event/date
    if (!targetDate) {
      return;
    }

    // Update langsung
    setTime(
      calculateTimeRemaining(targetDate),
    );

    // Update setiap detik
    const interval = setInterval(() => {
      setTime(
        calculateTimeRemaining(targetDate),
      );
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [targetDate]);


  // ========================================
  // RENDER
  // ========================================

  return (
    <div
      className="
        flex
        items-baseline
        justify-end
        whitespace-nowrap
        text-right
        tabular-nums
      "
    >

      {/* DAYS */}

      <span
        className="
          inline-block
          w-[3ch]
          text-right
          font-display
          text-lg
          font-light
          leading-none
        "
      >
        {time.days}
      </span>

      <span
        className="
          ml-0.5
          text-[8px]
          uppercase
          tracking-[0.08em]
          text-stone-400
        "
      >
        d
      </span>


      {/* SEPARATOR */}

      <span
        className="
          mx-1
          text-[10px]
          text-stone-300
        "
      >
        :
      </span>


      {/* HOURS */}

      <span
        className="
          inline-block
          w-[2ch]
          text-right
          font-display
          text-lg
          font-light
          leading-none
        "
      >
        {pad(time.hours)}
      </span>

      <span
        className="
          ml-0.5
          text-[8px]
          uppercase
          tracking-[0.08em]
          text-stone-400
        "
      >
        h
      </span>


      {/* SEPARATOR */}

      <span
        className="
          mx-1
          text-[10px]
          text-stone-300
        "
      >
        :
      </span>


      {/* MINUTES */}

      <span
        className="
          inline-block
          w-[2ch]
          text-right
          font-display
          text-lg
          font-light
          leading-none
        "
      >
        {pad(time.minutes)}
      </span>

      <span
        className="
          ml-0.5
          text-[8px]
          uppercase
          tracking-[0.08em]
          text-stone-400
        "
      >
        m
      </span>


      {/* SEPARATOR */}

      <span
        className="
          mx-1
          text-[10px]
          text-stone-300
        "
      >
        :
      </span>


      {/* SECONDS */}

      <span
        className="
          inline-block
          w-[2ch]
          text-right
          font-display
          text-lg
          font-light
          leading-none
        "
      >
        {pad(time.seconds)}
      </span>

      <span
        className="
          ml-0.5
          text-[8px]
          uppercase
          tracking-[0.08em]
          text-stone-400
        "
      >
        s
      </span>

    </div>
  );
}