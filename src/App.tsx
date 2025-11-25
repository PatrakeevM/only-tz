import React, { useState } from "react";

import "./main.scss";
import CircleSwitcher from "./components/CircleSwitcher";
import SwiperDate from "./components/SwiperDate";

const App: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(5);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className="container">
      <div className="title-box">
        <div className="accent"></div>
        <h1>Исторические даты</h1>
      </div>
      <CircleSwitcher onDotClick={handleDotClick} activeIndex={activeIndex} />
      <SwiperDate />
    </div>
  );
};

export default App;
