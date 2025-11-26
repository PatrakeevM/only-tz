import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { Swiper, SwiperSlide, SwiperClass } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { stagesData } from "../../data/stagesData";

import "swiper/css";
import "swiper/css/navigation";
import "./Swiper.scss";

interface SwiperDateProps {
  activeStage: number;
  onNext: () => void;
  onPrev: () => void;
}

const SwiperDate: React.FC<SwiperDateProps> = ({
  activeStage,
  onNext,
  onPrev,
}) => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(
    null
  );
  const swiperWrapperRef = useRef<HTMLDivElement | null>(null);
  const currentStageEvents = stagesData[activeStage].events;

  useEffect(() => {
    if (swiperInstance) {
      swiperInstance.slideTo(0);
    }

    if (swiperWrapperRef.current) {
      const slides = swiperWrapperRef.current.querySelectorAll(".swiper-slide");
      gsap.fromTo(
        slides,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    }
  }, [activeStage, swiperInstance]);

  const formatNumber = (num: number) => {
    return num < 10 ? `0${num}` : `${num}`;
  };

  return (
    <div className="slider-wrapper" ref={swiperWrapperRef}>
      <div className="swiper-header">
        <div className="swiper-pagination">
          {formatNumber(activeStage + 1)}/{formatNumber(stagesData.length)}
        </div>
        <div className="swiper-nav-btns">
          <ChevronLeft
            className={`swiper-nav-btn swiper-nav-btn-prev ${activeStage === 0 ? 'disabled' : ''}`}
            onClick={activeStage === 0 ? undefined : onPrev}
          />
          <ChevronRight
            className={`swiper-nav-btn swiper-nav-btn-next ${activeStage === stagesData.length - 1 ? 'disabled' : ''}`}
            onClick={activeStage === stagesData.length - 1 ? undefined : onNext}
          />
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={80}
        slidesPerView={3}
        onSwiper={setSwiperInstance}
        allowTouchMove={false}
        watchOverflow={true}
        className="swiper-main"
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1200: {
            slidesPerView: 3,
            spaceBetween: 80,
          },
        }}
      >
        {currentStageEvents.map((event, index) => (
          <SwiperSlide key={index}>
            <div className="event-card">
              <div className="event-year">{event.year}</div>
              <div className="event-content">{event.content}</div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperDate;
