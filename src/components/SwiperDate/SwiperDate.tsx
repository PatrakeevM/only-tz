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

  const handlePaginationClick = (index: number) => {
    const diff = index - activeStage;
    if (diff > 0) {
      for (let i = 0; i < diff; i++) {
        onNext();
      }
    } else if (diff < 0) {
      for (let i = 0; i < Math.abs(diff); i++) {
        onPrev();
      }
    }
  };

  return (
    <div className="slider-wrapper" ref={swiperWrapperRef}>
      <div className="swiper-header">
        <div className="swiper-header-left">
          <div className="swiper-pagination-text">
            {formatNumber(activeStage + 1)}/{formatNumber(stagesData.length)}
          </div>
          <div className="swiper-nav-btns">
            <button
              className={`swiper-nav-btn swiper-nav-btn-prev ${activeStage === 0 ? 'disabled' : ''}`}
              onClick={activeStage === 0 ? undefined : onPrev}
              disabled={activeStage === 0}
            >
              <ChevronLeft />
            </button>
            <button
              className={`swiper-nav-btn swiper-nav-btn-next ${activeStage === stagesData.length - 1 ? 'disabled' : ''}`}
              onClick={activeStage === stagesData.length - 1 ? undefined : onNext}
              disabled={activeStage === stagesData.length - 1}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <div className="swiper-pagination-custom">
          {stagesData.map((_, index) => (
            <span
              key={index}
              className={`swiper-pagination-bullet ${index === activeStage ? 'swiper-pagination-bullet-active' : ''}`}
              onClick={() => handlePaginationClick(index)}
            />
          ))}
        </div>
      </div>

      <div className="swiper-container">
        <Swiper
          modules={[Navigation]}
          spaceBetween={80}
          slidesPerView={3}
          onSwiper={setSwiperInstance}
          allowTouchMove={true}
          watchOverflow={true}
          className="swiper-main"
          navigation={{
            prevEl: '.swiper-events-button-prev',
            nextEl: '.swiper-events-button-next',
          }}
          breakpoints={{
            320: {
              slidesPerView: 1.5,
              spaceBetween: 20,
              allowTouchMove: true,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 40,
              allowTouchMove: false,
            },
            1200: {
              slidesPerView: 3,
              spaceBetween: 80,
              allowTouchMove: false,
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
        <button className="swiper-events-button-prev">
          <ChevronLeft />
        </button>
        <button className="swiper-events-button-next">
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

export default SwiperDate;
