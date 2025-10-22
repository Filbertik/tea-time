import { FC, useState, useEffect } from "react";
import Countdown, { zeroPad } from "react-countdown";

type Props = {
  setIsStartBreak: (p: boolean) => void;
};

const Completionist: FC<Props> = ({ setIsStartBreak }) => {
  return (
    <button className="start-btn" onClick={() => setIsStartBreak(true)}>
      Start break
    </button>
  );
};

export const App = () => {
  const [isStartBreak, setIsStartBreak] = useState(false);
  const [time, setTime] = useState("15");
  const [bgVideo, setBgVideo] = useState("/bg3.mp4"); // template bg

  // randomize
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * 6) + 1; //swiching one of  1–6
    setBgVideo(`/bg${randomIndex}.mp4`);
  }, []);

  const renderer = ({
    minutes,
    seconds,
    completed,
  }: {
    minutes: number;
    seconds: number;
    completed: boolean;
  }) => {
    if (completed) {
      return <Completionist setIsStartBreak={setIsStartBreak} />;
    } else {
      return minutes >= 10 ? (
        <h1 className="glitch-text text-aqua-900 text-6xl">
          {zeroPad(minutes)}:{zeroPad(seconds)}
        </h1>
      ) : (
        <h1 className="glitch-text text-red-700 text-6xl">
          {zeroPad(minutes)}:{zeroPad(seconds)}
        </h1>
      );
    }
  };

  return (
    <div className="relative h-screen flex justify-start items-center">
      {/* random bg */}
      <video
        autoPlay
        muted
        loop
        key={bgVideo} // for reload
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      <div className="absolute top-[18%] left-[60%] z-10">
        {/* <div className="ml-10 border-4 rounded-2xl p-10 backdrop-blur-sm bg-white/10 border-white-900 shadow-aqua-800 shadow-lg"> */}

        <div
          className="ml-10 p-10 backdrop-blur-sm bg-white/10 border-4 border-white-900 shadow-aqua-800 shadow-lg flex flex-col items-center justify-center"
          style={{
            clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
            width: "250px",
            height: "250px",
            boxShadow: "0 0 0 4px rgba(255, 255, 255, 0.8)",
          }}
        >
          <h1
            onClick={() => setTime(prompt("Enter time (in minutes):") ?? "15")}
            className="glitch-text text-white text-2xl font-bold"
            data-text="Tea time"
          >
            Tea time
          </h1>
          <div className="text-white/90 text-1xl font-bold">
            {!isStartBreak && (
              <Completionist setIsStartBreak={setIsStartBreak} />
            )}
            {isStartBreak && (
              <Countdown
                date={Date.now() + +time * 60 * 1000}
                precision={3}
                renderer={renderer}
              >
                <h1 className="glitch-text">Go back & work!!</h1>
              </Countdown>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
