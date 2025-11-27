import React, { useEffect, useRef } from "react";
import gsap from "gsap";

import { Stage } from "../../data/stagesData";

import "./CircleSwitcher.scss";

const APP_BG_COLOR = "rgba(244, 245, 249, 1)";
const TEXT_BLUE_COLOR = "rgba(66, 86, 122, 1)";

interface CircleSwitcherProps {
  activeStage: number;
  onStageChange: (stage: number) => void;
  stagesData: Stage[];
}

const CircleSwitcher: React.FC<CircleSwitcherProps> = ({
  activeStage,
  onStageChange,
  stagesData,
}) => {
  const circleRef = useRef<HTMLDivElement | null>(null);
  const yearStartRef = useRef<HTMLParagraphElement | null>(null);
  const yearEndRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!circleRef.current) return;

    const totalStages = stagesData.length;
    const angleStep = 360 / totalStages;
    const angle = ((totalStages - 1) - activeStage) * angleStep;
    
    gsap.to(circleRef.current, {
      rotation: angle,
      duration: 1,
      ease: "power2.inOut",
    });

    const dots = circleRef.current.querySelectorAll<HTMLDivElement>(".dot");
    dots.forEach((dot, index) => {
      const inner = dot.querySelector<HTMLDivElement>(".dot__inner");
      const span = dot.querySelector("span");
      
      if (inner) {
        gsap.to(inner, {
          rotation: -angle,
          duration: 1,
          ease: "power2.inOut",
        });
      }

      if (index === activeStage) {
        if (inner) {
          gsap.to(inner, {
            width: 50,
            height: 50,
            backgroundColor: APP_BG_COLOR,
            border: `1px solid ${TEXT_BLUE_COLOR}`,
            duration: 0.5,
            ease: "power2.out",
          });
        }
        if (span) {
          gsap.to(span, { opacity: 1, duration: 0.3 });
        }
      } else {
        if (inner) {
          gsap.to(inner, {
            width: 6,
            height: 6,
            backgroundColor: TEXT_BLUE_COLOR,
            border: "none",
            duration: 0.3,
          });
        }
        if (span) {
          gsap.to(span, { opacity: 0, duration: 0.3 });
        }
      }
    });
  }, [activeStage]);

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
      const dotIndex = parseInt(target.getAttribute("data-index") || "0");
      
      if (dotIndex === activeStage) return;

      const inner = target.querySelector<HTMLDivElement>(".dot__inner");
      if (inner) gsap.to(inner, hoverStyles);

      const span = target.querySelector("span");
      if (span) gsap.to(span, { opacity: 1, duration: 0.3 });
    };

    const handleMouseLeave = (event: MouseEvent) => {
      const target = event.currentTarget as HTMLDivElement;
      const dotIndex = parseInt(target.getAttribute("data-index") || "0");
      
      if (dotIndex === activeStage) return;

      const inner = target.querySelector<HTMLDivElement>(".dot__inner");
      if (inner) gsap.to(inner, leaveStyles);

      const span = target.querySelector("span");
      if (span) gsap.to(span, { opacity: 0, duration: 0.3 });
    };

    dots.forEach((dot) => {
      dot.addEventListener("mouseenter", handleMouseEnter);
      dot.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      dots.forEach((dot) => {
        dot.removeEventListener("mouseenter", handleMouseEnter);
        dot.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [activeStage]);

  useEffect(() => {
    const yearStart = stagesData[activeStage].yearStart;
    const yearEnd = stagesData[activeStage].yearEnd;

    if (yearStartRef.current) {
      const currentYearStart = { value: parseInt(yearStartRef.current.textContent || "0") };
      gsap.to(currentYearStart, {
        value: yearStart,
        duration: 0.8,
        ease: "power2.out",
        onUpdate: () => {
          if (yearStartRef.current) {
            yearStartRef.current.textContent = Math.round(currentYearStart.value).toString();
          }
        },
      });
    }

    if (yearEndRef.current) {
      const currentYearEnd = { value: parseInt(yearEndRef.current.textContent || "0") };
      gsap.to(currentYearEnd, {
        value: yearEnd,
        duration: 0.8,
        ease: "power2.out",
        onUpdate: () => {
          if (yearEndRef.current) {
            yearEndRef.current.textContent = Math.round(currentYearEnd.value).toString();
          }
        },
      });
    }
  }, [activeStage, stagesData]);

  const getDisplayNumber = (dotIndex: number) => {
    return dotIndex + 1;
  };

  const isActive = (dotIndex: number) => {
    return dotIndex === activeStage;
  };

  const handleDotClick = (dotIndex: number) => {
    onStageChange(dotIndex);
  };

  const getDotPosition = (index: number) => {
    const totalStages = stagesData.length;
    const angleStep = 360 / totalStages;
    const angleInDegrees = index * angleStep;
    const angleInRadians = (angleInDegrees * Math.PI) / 180;
    
    const x = 50 + 50 * Math.cos(angleInRadians);
    const y = 50 + 50 * Math.sin(angleInRadians);
    
    return {
      left: `${x}%`,
      top: `${y}%`,
    };
  };

  return (
    <>
      <div className="circle" ref={circleRef}>
        {Array.from({ length: stagesData.length }, (_, dotIndex) => (
          <div
            key={dotIndex}
            className={`dot ${isActive(dotIndex) ? "dot--active" : ""}`}
            data-index={dotIndex}
            onClick={() => handleDotClick(dotIndex)}
            style={getDotPosition(dotIndex)}
          >
            <div className="dot__inner">
              <span>{getDisplayNumber(dotIndex)}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="years">
        <p className="year-first" ref={yearStartRef}>{stagesData[activeStage].yearStart}</p>
        <p className="year-second" ref={yearEndRef}>{stagesData[activeStage].yearEnd}</p>
      </div>
    </>
  );
};

export default CircleSwitcher;
