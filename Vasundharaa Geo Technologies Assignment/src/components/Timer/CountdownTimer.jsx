import { useEffect, useRef, useState } from "react";

export default function CountdownTimer() {
  const [seconds, setSeconds] = useState(10);
  const [timeLeft, setTimeLeft] = useState(10000);
  const [status, setStatus] = useState("Idle");
  const intervalRef = useRef(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("timer"));
    if (saved?.status === "Running") {
      const diff = Date.now() - saved.last;
      setTimeLeft(Math.max(0, saved.timeLeft - diff));
      setStatus("Running");
    }
  }, []);

  useEffect(() => {
    if (status === "Running") {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 10) {
            clearInterval(intervalRef.current);
            setStatus("Completed");
            return 0;
          }
          return prev - 10;
        });
      }, 10);
    }
    return () => clearInterval(intervalRef.current);
  }, [status]);

  useEffect(() => {
    localStorage.setItem("timer", JSON.stringify({ timeLeft, status, last: Date.now() }));
  }, [timeLeft, status]);

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold">Countdown Timer</h2>
      <input type="number" value={seconds}
        disabled={status === "Running"}
        onChange={e => setSeconds(e.target.value)} className="border p-1" />

      <div className="text-2xl my-2">{(timeLeft / 1000).toFixed(2)}s</div>
      <p>Status: {status}</p>

      {status !== "Running" && status !== "Completed" &&
        <button onClick={() => { setTimeLeft(seconds * 1000); setStatus("Running"); }} className="bg-blue-500 text-white px-2">Start</button>}

      {status === "Running" &&
        <button onClick={() => setStatus("Paused")} className="bg-yellow-500 px-2 ml-2">Pause</button>}

      {status === "Paused" &&
        <button onClick={() => setStatus("Running")} className="bg-green-500 px-2 ml-2">Resume</button>}

      <button onClick={() => { setStatus("Idle"); setTimeLeft(seconds * 1000); }} className="bg-red-500 text-white px-2 ml-2">Reset</button>
    </div>
  );
}
