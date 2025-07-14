import React, { useState, useEffect, useRef } from "react";

const App = () => {
  const [length, setLength] = useState(10);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeUppercase, setIncludeUppercase] = useState(false);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeSpecial, setIncludeSpecial] = useState(false);
  const [password, setPassword] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  const passwordRef = useRef(null);

  const generatePassword = React.useCallback(() => {
    let charset = "";
    if (includeNumbers) charset += "0123456789";
    if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (includeSpecial) charset += "!@#$%^&*()_+{}[]<>?,.";

    if (!charset) return setPassword("");

    let newPassword = "";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * charset.length);
      newPassword += charset.charAt(index);
    }

    setPassword(newPassword);
  }, [length, includeNumbers, includeUppercase, includeLowercase, includeSpecial]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const handleCopy = () => {
    if (passwordRef.current) {
      passwordRef.current.select();
      navigator.clipboard.writeText(password);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center text-sky-800 mb-4">Password Generator</h1>

        {/* Password Output */}
        <div className="flex mb-4">
          <input
            ref={passwordRef}
            type="text"
            readOnly
            value={password}
            className="flex-grow px-3 py-2 border border-sky-600 rounded-l-md focus:outline-none focus:ring-2 focus:ring-sky-200 text-sm transition"
          />
          <button
            onClick={handleCopy}
            className={`px-4 rounded-r-md font-medium transition-all duration-200 ${
              isCopied
                ? "bg-emerald-500 text-white"
                : "bg-sky-500 text-white hover:bg-sky-600 active:bg-sky-600"
            }`}
          >
            {isCopied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Length Slider */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-sky-600">Length: {length}</label>
          <input
            type="range"
            min="4"
            max="20"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full h-2 bg-sky-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
        </div>

        {/* 2x2 Grid Checkboxes */}
        <div className="grid grid-cols-2 gap-3 text-sm mb-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
              className="h-4 w-4 text-sky-600 rounded focus:ring-sky-500 border-sky-300"
            />
            <span className="text-sky-800">Numbers</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={includeSpecial}
              onChange={() => setIncludeSpecial(!includeSpecial)}
              className="h-4 w-4 text-sky-600 rounded focus:ring-sky-500 border-sky-300"
            />
            <span className="text-sky-800">Special Chars</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={() => setIncludeUppercase(!includeUppercase)}
              className="h-4 w-4 text-sky-600 rounded focus:ring-sky-500 border-sky-300"
            />
            <span className="text-sky-800">Uppercase</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={() => setIncludeLowercase(!includeLowercase)}
              className="h-4 w-4 text-sky-600 rounded focus:ring-sky-500 border-sky-300"
            />
            <span className="text-sky-800">Lowercase</span>
          </label>
        </div>

        {/* Hook Info */}
        <div className="mt-4 bg-sky-600 text-white text-center py-2 rounded-lg text-sm transition hover:bg-sky-700">
          Hooks used: <span className="text-sky-300 font-semibold">useRef</span>,{" "}
          <span className="text-sky-300 font-semibold">useState</span>,{" "}
          <span className="text-sky-300 font-semibold">useEffect</span>
        </div>
      </div>
    </div>
  );
};

export default App;