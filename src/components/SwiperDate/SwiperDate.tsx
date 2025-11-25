import React, { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide, SwiperClass, useSwiper } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slidesData = [
  {
    id: 0,
    year: "2015",
    title: "Частное солнечное затмение...",
    content: "13 сентября частное солнечное затмение, видимое в Южной Африке и части Антарктиды",
  },
  {
    id: 1,
    year: "2016",
    title: "Телескоп «Хаббл»...",
    content: "Телескоп «Хаббл» обнаружил самую удаленную из всех обнаруженных галактик...",
  },
  {
    id: 2,
    year: "2017",
    title: "Компания Тесла...",
    content: "Компания Тесла официально представила первый в мире электрический грузовик Tesla Semi",
  },
  { id: 3, year: "2018", title: "Заголовок 4", content: "Текст 4" },
  { id: 4, year: "2019", title: "Заголовок 5", content: "Текст 5" },
  { id: 5, year: "2020", title: "Заголовок 6", content: "Текст 6" },
];

const SwiperNavButtons = () => {
  const swiper = useSwiper();

  return (
    <div className="swiper-nav-btns">
      <button onClick={() => swiper.slidePrev()}></button>
      <button onClick={() => swiper.slideNext()}></button>
    </div>
  );
};


const SwiperDate = () => {
  const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (swiperInstance) {
        swiperInstance.on('slideChange', () => {
            setActiveIndex(swiperInstance.activeIndex);
        });
    }
  }, [swiperInstance]);


  return (
    <div className="slider-wrapper">
      <div className="title-box">
        <div className="accent"></div>
        <h1>Исторические даты</h1>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        onSwiper={setSwiperInstance}
        className="swiper-main"
      >
        {slidesData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="slide-content">
              <p className="slide-year">{slide.year}</p>
              <div className="slide-details">
                <h3>{slide.title}</h3>
                <p>{slide.content}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
        <SwiperNavButtons />
      </Swiper>
    </div>
  );
};

export default SwiperDate;
