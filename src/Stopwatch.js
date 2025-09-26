import React, { useState, useEffect, useRef } from 'react';
import './Stopwatch.css';

const Stopwatch = () => {
  const [milliseconds, setMilliseconds] = useState(0); // Time in ms
  const [isActive, setIsActive] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setMilliseconds((prev) => prev + 10);
      }, 10); // update every 10ms
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive]);

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    const centiseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
    return `${hrs}:${mins}:${secs}:${centiseconds}`;
  };

  const handleStart = () => {
    setIsActive(true);
  };

  const handleStop = () => {
    setIsActive(false);
    clearInterval(intervalRef.current);
  };

  const handleReset = () => {
    setIsActive(false);
    clearInterval(intervalRef.current);
    setMilliseconds(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps((prevLaps) => [...prevLaps, milliseconds]);
  };

  return (
    <div className="stopwatch-container">
      <h1 className="stopwatch-title">Stopwatch</h1>
      <div className="stopwatch-timer">{formatTime(milliseconds)}</div>

      <div className="stopwatch-buttons">
        <button
          onClick={handleStart}
          disabled={isActive}
          className="stopwatch-button start"
        >
          Start
        </button>
        <button
          onClick={handleStop}
          disabled={!isActive}
          className="stopwatch-button stop"
        >
          Stop
        </button>
        <button
          onClick={handleReset}
          className="stopwatch-button reset"
        >
          Reset
        </button>
        <button
          onClick={handleLap}
          disabled={!isActive}
          className="stopwatch-button lap"
        >
          Lap
        </button>
      </div>

      {laps.length > 0 && (
        <div className="stopwatch-laps">
          <h2>Laps</h2>
          <ul>
            {laps.map((lap, index) => (
              <li key={index}>
                Lap {index + 1}: {formatTime(lap)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Stopwatch;
