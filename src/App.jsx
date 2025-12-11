import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [value, setValue] = useState("");
  const buttons = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"];

  const handleClick = (btn) => {
    if (btn === "=") {
      try { setValue(String(eval(value))); } catch { setValue("Error"); }
    } else { setValue(value + btn); }
  };

  const handleClear = () => setValue("");

  useEffect(() => {
    const handleKey = (e) => {
      const key = e.key;
      if (buttons.includes(key)) handleClick(key);
      if (key === "Enter") handleClick("=");
      if (key === "Backspace") setValue(value.slice(0, -1));
      if (key.toLowerCase() === "c") handleClear();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [value]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-80 bg-gray-800 shadow-2xl rounded-3xl p-5 border border-gray-700"
      >
        <input
          className="w-full p-5 text-right text-3xl rounded-2xl bg-gray-900 text-white shadow-inner tracking-wide"
          value={value}
          readOnly
        />

        <div className="grid grid-cols-4 gap-4 mt-5">
          {buttons.map((btn, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.85 }}
              className="w-full h-14 rounded-2xl bg-gray-700 text-white text-xl font-semibold shadow-md hover:bg-gray-600 transition"
              onClick={() => handleClick(btn)}
            >
              {btn}
            </motion.button>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          className="w-full h-14 rounded-2xl bg-red-600 text-white text-xl font-semibold mt-5 shadow-md hover:bg-red-500 transition"
          onClick={handleClear}
        >
          Clear
        </motion.button>
      </motion.div>
    </div>
  );
}