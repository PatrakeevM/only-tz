import React, { useEffect, useRef } from "react";
import gsap from "gsap";

import "./CircleSwitcher.scss";

const APP_BG_COLOR = "rgba(244, 245, 249, 1)";
const TEXT_BLUE_COLOR = "rgba(66, 86, 122, 1)";

interface CircleSwitcherProps {
  onDotClick: (i: number) => void;
  activeIndex: number;
}

const CircleSwitcher: React.FC<CircleSwitcherProps> = ({
  activeIndex,
  onDotClick,
}) => {
  const circleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!circleRef.current) return;

    const dots = circleRef.current.querySelectorAll<HTMLDivElement>(".dot");

    const hoverStyles = {
      width: 50,
      height: 50,
      backgroundColor: APP_BG_COLOR,
      border: `1px solid ${TEXT_BLUE_COLOR}`,
      duration: 0.5,
      ease: "power2.out",
    };

    const leaveStyles = {
      width: 6,
      height: 6,
      backgroundColor: TEXT_BLUE_COLOR,
      border: "none",
      duration: 0.3,
    };

    const handleMouseEnter = (event: MouseEvent) => {
      const target = event.currentTarget as HTMLDivElement;
      const inner = target.querySelector<HTMLDivElement>(".dot__inner");

      if (inner) gsap.to(inner, hoverStyles);

      const span = target.querySelector("span");

      if (span) gsap.to(span, { opacity: 1, duration: 0.3 });
    };

    const handleMouseLeave = (event: MouseEvent) => {
      const target = event.currentTarget as HTMLDivElement;
      const inner = target.querySelector<HTMLDivElement>(".dot__inner");

      if (inner) gsap.to(inner, leaveStyles);

      const span = target.querySelector("span");

      if (span) gsap.to(span, { opacity: 0, duration: 0.3 });
    };

    dots.forEach((dot, index) => {
      if (index === 5) return;

      const span = dot.querySelector("span");

      if (span) span.style.opacity = "0";

      dot.addEventListener("mouseenter", handleMouseEnter);
      dot.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      dots.forEach((dot, index) => {
        if (index === 5) return;
        dot.removeEventListener("mouseenter", handleMouseEnter);
        dot.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div className="circle" ref={circleRef}>
        <div
          className={`dot ${activeIndex === 0 ? "dot--active" : ""}`}
          onClick={() => onDotClick(0)}
        >
          <div className="dot__inner">
            <span>1</span>
          </div>
        </div>
        <div className={`dot ${activeIndex === 1 ? 'dot--active' : ''}`} onClick={() => onDotClick(1)}>
          <div className="dot__inner">
            <span>2</span>
          </div>
        </div>
        <div className={`dot ${activeIndex === 2 ? 'dot--active' : ''}`} onClick={() => onDotClick(2)}>
          <div className="dot__inner">
            <span>3</span>
          </div>
        </div>
        <div className={`dot ${activeIndex === 3 ? 'dot--active' : ''}`} onClick={() => onDotClick(3)}>
          <div className="dot__inner">
            <span>4</span>
          </div>
        </div>
        <div className={`dot ${activeIndex === 4 ? 'dot--active' : ''}`} onClick={() => onDotClick(4)}>
          <div className="dot__inner">
            <span>5</span>
          </div>
        </div>
        <div className={`dot ${activeIndex === 5 ? 'dot--active' : ''}`} onClick={() => onDotClick(5)}>
          <div className="dot__inner">
            <span>6</span>
          </div>
        </div>
      </div>
      <div className="years">
        <p className="year-first">2015</p>
        <p className="year-second">2022</p>
      </div>
    </>
  );
};

export default CircleSwitcher;
