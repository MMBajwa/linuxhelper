interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export default function Header({ darkMode, setDarkMode }: HeaderProps) {
  return (
    <header className={`${darkMode ? "bg-gray-950 border-green-900" : "bg-white border-gray-200"} border-b-2`}>
      <div className="container mx-auto px-6 py-5 flex items-center justify-between max-w-7xl">
        <div className="flex items-center space-x-4">
          <div className="text-5xl">🐧</div>
          <div>
            <h1 className={`text-3xl font-bold font-mono ${darkMode ? "text-green-400" : "text-gray-900"}`}>
              LinuxLab AI
            </h1>
            <p className={`text-base font-mono ${darkMode ? "text-green-600" : "text-gray-600"}`}>
              $ Your Intelligent Linux Command Assistant
            </p>
          </div>
        </div>
        
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-3 rounded-lg text-lg font-mono transition-colors ${
            darkMode 
              ? "bg-green-900/30 hover:bg-green-900/50 text-green-400 border-2 border-green-700" 
              : "bg-gray-100 hover:bg-gray-200 text-gray-700 border-2 border-gray-300"
          }`}
          aria-label="Toggle theme"
        >
          {darkMode ? "[TERMINAL]" : "[LIGHT]"}
        </button>
      </div>
    </header>
  );
}
