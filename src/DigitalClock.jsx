import { useState, useEffect } from "react";
function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  function formatTime() {
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();
    const meridium = hours < 12 ? "AM" : "PM";

    hours = hours % 12 || 12;

    return `${padZero(hours)}:${padZero(minutes)}:${padZero(
      seconds
    )} ${meridium}`;
  }

  function padZero(number) {
    return (number < 10 ? "0" : "") + number;
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen font-mono">
      <p className="text-[1.5rem] sm:text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] lg:text-[5.5rem] text-white-100 text-bold drop-shadow-[0_0_15px_rgba(255,255,255,0.95)]">
        Digital Clock
      </p>
      <p className="text-[2rem] sm:text-[4rem] md:text-[6rem] lg:text-[8rem] xl:text-[10rem] text-white-100 text-extrabold drop-shadow-[0_0_3px_rgba(255,255,255,.75)]">
        {formatTime()}
      </p>
    </div>
  );
}

export default DigitalClock;
