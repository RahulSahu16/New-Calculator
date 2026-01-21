import "./App.css";
import { useState } from "react";


function App() {
  const [value, setValue] = useState("");

  const handleButton = (value) => {
    setValue((prev) => prev + value);
  };

  const handleClear = () => {
    setValue("");
  };

  const handleEqual = () => {
    try {
      setValue(eval(value));
    } catch (error) {
      setValue("Error");
    }
  };

  const handleDelete = () => {
    setValue(value.slice(0,-1))
  };

  const ButtonStyle = "text-2xl font-bold border-2 rounded-2xl border-y-black flex justify-center items-center";
  const SymbolStyle = "text-2xl font-bold border-2 rounded-2xl border-y-red";

  return (
    <>
      <div>
        <h1 className=" text-amber-100 text-5xl flex justify-center bg-black p-5 rounded">"Calculator"</h1>
      </div>
      <div className="flex justify-center items-center min-h-screen bg-gray-400">
        
        <div className="bg-gray-500 py-8  pt- px-7 rounded-xl shadow-xl w-150 h-100 text-white">
          <div className="text-right w-full overflow-hidden text-[40px]">{value || "0"}
          </div>
          <hr className="border-gray-600"/>
          <div className="grid grid-cols-4 gap-4 mt-3">
            <button onClick={handleClear} className="` text-white text-3xl rounded-2xl bg-red-700  ${SymbolStyle}`">AC</button>
            <button onClick={handleDelete} className={SymbolStyle}>Del</button>
            <button onClick={() => handleButton("%")} className={SymbolStyle}>%</button>
            <button onClick={() => handleButton("/")} className={SymbolStyle}>/</button>
            <button onClick={() => handleButton("7")} className={ButtonStyle}>7</button>
            <button onClick={() => handleButton("8")} className={ButtonStyle}>8</button>
            <button onClick={() => handleButton("9")} className={ButtonStyle}>9</button>
            <button onClick={() => handleButton("*")} className={SymbolStyle}>*</button>
            <button onClick={() => handleButton("4")} className={ButtonStyle}>4</button>
            <button onClick={() => handleButton("5")} className={ButtonStyle}>5</button>
            <button onClick={() => handleButton("6")} className={ButtonStyle}>6</button>
            <button onClick={() => handleButton("-")} className={SymbolStyle}>-</button>
            <button onClick={() => handleButton("1")} className={ButtonStyle}>1</button>
            <button onClick={() => handleButton("2")} className={ButtonStyle}>2</button>
            <button onClick={() => handleButton("3")} className={ButtonStyle}>3</button>
            <button onClick={() => handleButton("+")} className={SymbolStyle}>+</button>           
            <button onClick={() => handleButton("0")} className={ButtonStyle}>0</button>
            <button onClick={() => handleButton(".")} className={ButtonStyle}>.</button>
            <button onClick={handleEqual} className="text-white text-3xl rounded-2xl bg-green-700  col-span-2">=</button>  
          </div>
        </div>
      </div>
    
    </>
  );
}

export default App;
