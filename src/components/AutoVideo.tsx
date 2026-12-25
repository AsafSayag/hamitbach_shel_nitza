"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** שם הקובץ בתיקיית public/video, בלי סיומת. צריך להיות גם קובץ ‎.webp באותו שם לתמונת הפתיחה. */
  name: string;
  /** תיאור קצר של מה שרואים, לקוראי מסך */
  label: string;
  width: number;
  height: number;
  className?: string;
  /** לסרטון שנמצא רחוק מתחת לפתיח: הקובץ יורד רק כשהגולש מתקרב אליו, ועד אז רואים את תמונת הפתיחה. */
  lazy?: boolean;
};

function motionOff() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("a11y-motion")
  );
}

/**
 * סרטון קצר בלי קול שמתנגן בלולאה.
 * מתנגן אוטומטית כל עוד הוא על המסך, גם במובייל, ועוצר כשיוצאים ממנו.
 * יש כפתור עצירה, ומי שביקש "בלי אנימציות" רואה תמונה ומפעיל בעצמו.
 */
export default function AutoVideo({ name, label, width, height, className, lazy = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // דפדפני מובייל מנגנים אוטומטית רק סרטון מושתק, אז מוודאים את זה גם ברמת המאפיין
    v.muted = true;
    v.defaultMuted = true;
    let visible = false;

    const tryPlay = () => {
      if (!visible || userPaused.current || motionOff()) return;
      v.play().catch(() => {});
    };

    if (motionOff()) v.pause();

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) tryPlay();
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);

    // סרטון "עצל": מתחילים להוריד אותו מסך אחד לפני שהוא נכנס לתצוגה, כדי שיתנגן מיד כשמגיעים אליו
    let near: IntersectionObserver | null = null;
    if (lazy && !motionOff()) {
      near = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          v.preload = "auto";
          near?.disconnect();
        },
        { rootMargin: "100% 0px" },
      );
      near.observe(v);
    }

    // מצב חיסכון בסוללה חוסם ניגון אוטומטי: מנסים שוב בנגיעה הראשונה במסך ובחזרה לדף
    const onGesture = () => {
      if (v.paused) tryPlay();
    };
    const onVisibility = () => {
      if (!document.hidden) tryPlay();
    };
    document.addEventListener("touchend", onGesture, { passive: true });
    document.addEventListener("click", onGesture);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      near?.disconnect();
      document.removeEventListener("touchend", onGesture);
      document.removeEventListener("click", onGesture);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [lazy]);

  function toggle(e: React.MouseEvent) {
    e.stopPropagation();
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  }

  return (
    <div className={`vid${className ? ` ${className}` : ""}`}>
      <video
        ref={ref}
        src={`/video/${name}.mp4`}
        poster={`/video/${name}.webp`}
        width={width}
        height={height}
        autoPlay={!lazy}
        muted
        loop
        playsInline
        preload={lazy ? "none" : "metadata"}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="vid-toggle"
        onClick={toggle}
        aria-label={playing ? "עצירת הסרטון" : "הפעלת הסרטון"}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3.5v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5.500v13l11-6.500z" />}
        </svg>
      </button>
    </div>
  );
}
