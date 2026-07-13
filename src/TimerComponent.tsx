import { useEffect, useState } from "react";

export const TimerComponent = () => {
  const [counter, setCounter] = useState(0);
  const time = (new Date()).getTime();

  useEffect(() => {
    const timer = setTimeout(() => setCounter(counter + 1), 1000);
    return () => {
      clearTimeout(timer);
    }
  }, [counter]);

  return (
    <div>{time} - {counter}</div>
  )
}
