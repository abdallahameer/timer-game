import { useState, useRef } from "react";
import Result from "./Overlay";
export default function Levels({ title, target }) {
  const [timerRemainning, setTimerRemainning] = useState(target * 1000);
  let timer = useRef();
  let dialog = useRef();


  const timerExcuted = timerRemainning > 0 && timerRemainning < target * 1000
  if (timerRemainning <= 0 ){
    clearInterval(timer.current)
    dialog.current.open()
  }

  function Reset(){
    setTimerRemainning(target * 1000)
  }

  function handelStart() {
    timer.current = setInterval(() => {
      setTimerRemainning((prevtimerRemainning) => prevtimerRemainning - 10);
    }, 10);
  }

  function handelStop() {
    dialog.current.open()
    clearInterval(timer.current);
  }

  return (
    <>
      <Result reset={Reset} ref={dialog} target={target} remainningtime={timerRemainning} />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {target} second{target > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timerExcuted ? handelStop : handelStart}>
            {timerExcuted ? "stop" : "start"} challenge
          </button>
        </p>
        <p className={timerExcuted ? "active" : undefined}>
          {timerExcuted ? "is running..." : "timer inactive"}
        </p>
      </section>
    </>
  );
}
