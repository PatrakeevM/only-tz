import React from "react";

import "./main.scss";
import CircleSwitcher from "./components/CircleSwitcher";

const App: React.FC = () => {
  return (
    <div className="container">
      <div className="title-box">
        <div className="accent"></div>
        <h1>Исторические даты</h1>
      </div>
      <CircleSwitcher />
    </div>
  );
};

export default App;
