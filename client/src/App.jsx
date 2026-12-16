import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { io } from "socket.io-client";

import OperatorPage from "./pages/OperatorPage";
import DisplayScreen from "./components/DisplayScreen";

function App() {
  const [counters, setCounters] = useState([]);

  useEffect(() => {
    const socket = io("http://localhost:3000");

    socket.on("counter-update", (updateCounter) => {
      setCounters((prevCounters) => {
        return prevCounters.map((counter) => {
          if (counter.name === updateCounter.name) {
            return updateCounter;
          }

          return counter;
        });
      });
    });

    socket.on("counters-reset", (updateCounters) => {
      setCounters(updateCounters);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    async function fetchcCounters() {
      try {
        const response = await fetch("http://localhost:3000/api/counters");

        if (!response.ok) {
          throw new Error("Gagal mengambil data antrean");
        }

        const data = await response.json();

        setCounters(data);
      } catch (error) {
        console.error("Error:", error);
      }
    }

    fetchcCounters();
  }, []);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === "counters" && event.newValue) {
        setCounters(JSON.parse(event.newValue));
      }
    }

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  async function handleNext(name) {
    try {
      const response = await fetch(`http://localhost:3000/api/counters/${name}/next`, {
        method: "POST",
      });

      if (!response.ok) {
        const errorData = await response.json();

        throw new Error(errorData.message);
      }

      const data = await response.json();

      announceQueue(data.counter.name, data.counter.lastNumber);
    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    }
  }

  async function handleReset() {
    const isConfirmed = window.confirm("Apakah kamu yakin ingin mereset semua nomor antrean?");

    if (!isConfirmed) {
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/counters/reset", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Gagal mereset semua antrean");
      }

      const data = await response.json();

      alert(data.message);
    } catch (error) {
      console.error("Error:", error);
      alert(error.message);
    }
  }

  function announceQueue(name, number) {
    const formattedNumber = String(number).padStart(3, "0");
    const message = `Nomor antrean ${name}, ${formattedNumber.split("").join(" ")}, silakan menuju loket ${name}.`;

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "id-ID";

    window.speechSynthesis.speak(utterance);
  }

  return (
    <Routes>
      <Route path="/" element={<OperatorPage counters={counters} onNext={handleNext} onReset={handleReset}></OperatorPage>}></Route>
      <Route path="/display" element={<DisplayScreen counters={counters}></DisplayScreen>}></Route>
    </Routes>
  );
}

export default App;
