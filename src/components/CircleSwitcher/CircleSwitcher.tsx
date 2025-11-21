import "./CircleSwitcher.scss";

const CircleSwitcher = () => {
  return (
    <>
      <div className="circle">
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot">
          <span>6</span>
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
