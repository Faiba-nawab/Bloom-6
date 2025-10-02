import React, { useState, useEffect } from "react";
import UserReportForm from "./components/UserReportForm";
import UserReportMap from "./components/UserReportMap";
import { db } from "./firebaseConfig";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { FaSun, FaMoon } from "react-icons/fa";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [reports, setReports] = useState([]);

  // Load theme
    useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);
  
  useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}, [darkMode]);

  
  // Firestore live updates
  useEffect(()=>{
    const q = query(collection(db,"userReports"), orderBy("timestamp","desc"));
    const unsub = onSnapshot(q, snap=>{
      const data = snap.docs.map(doc=>({id:doc.id,...doc.data()}));
      setReports(data);
    });
    return unsub;
  },[]);

  const toggleTheme = ()=>{
    setDarkMode(prev=>{
      const newMode = !prev;
      localStorage.setItem("theme", newMode ? "dark":"light");
      return newMode;
    });
  };

  return (
    <div>
      {/* Starry BG */}
      <div className="stars"></div>
      <div className="twinkling"></div>

      {/* Header */}
      <div className="flex justify-between items-center p-6 relative z-10">
        <h1 className="font-orbitron text-4xl font-extrabold text-gradient-cyan-blue drop-shadow-lg">🌱 BloomSphere</h1>
        <button onClick={toggleTheme} className={`p-3 rounded-full ${darkMode?"bg-gray-900 text-yellow-400":"bg-blue-600 text-white"}`}>
          {darkMode?<FaSun/>:<FaMoon/>}
        </button>
      </div>

      {/* Form */}
      <div className="glass-card p-6 mb-10 relative z-10">
        <UserReportForm reports={reports} setReports={setReports} />
      </div>

      {/* Map */}
      <div className="glass-card p-6 relative z-10">
        <h2 className="text-3xl font-exo font-semibold mb-6 text-center text-gradient-cyan-blue drop-shadow-lg">🌍 Field Reports Map</h2>
        <UserReportMap reports={reports} darkMode={darkMode} />
      </div>
    </div>
  );
}

export default App;
