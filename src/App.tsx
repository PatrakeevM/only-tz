import React, { useState } from "react";

import "./main.scss";
import CircleSwitcher from "./components/CircleSwitcher";
import SwiperDate from "./components/SwiperDate";
import { stagesData } from "./data/stagesData";

const App: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  const handleStageChange = (stage: number) => {
    setActiveStage(stage);
  };

  const handleNext = () => {
    setActiveStage((prev) => (prev < 5 ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setActiveStage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <div className="container">
      <div className="title-box">
        <div className="accent"></div>
        <h1>Исторические даты</h1>
      </div>
      <CircleSwitcher 
        activeStage={activeStage} 
        onStageChange={handleStageChange}
        stagesData={stagesData}
      />
      <SwiperDate 
        activeStage={activeStage}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
};

export default App;
