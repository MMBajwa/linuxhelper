interface WelcomeScreenProps {
  darkMode: boolean;
}

export default function WelcomeScreen({ darkMode }: WelcomeScreenProps) {
  const examples = [
    "How do I check disk space?",
    "List all files including hidden ones",
    "Show running processes",
    "Change file permissions",
    "Find files by name",
    "Check network connections"
  ];

  return (
    <div className="py-8">
      <div className="text-center mb-10">
        <h2 className={`text-4xl font-bold mb-4 font-mono ${darkMode ? "text-green-400" : "text-gray-900"}`}>
          {darkMode ? "$ " : ""}Welcome to LinuxLab AI
        </h2>
        <p className={`text-xl font-mono ${darkMode ? "text-green-500" : "text-gray-600"}`}>
          {darkMode ? "# " : ""}Ask any Linux question in natural language
        </p>
      </div>

      <div className={`${darkMode ? "bg-gray-950 border-green-700" : "bg-white border-gray-200"} rounded-lg border-2 shadow-xl p-8 mb-6`}>
        <h3 className={`text-2xl font-bold mb-6 font-mono ${darkMode ? "text-green-400" : "text-gray-900"}`}>
          {darkMode ? "[FEATURES]" : "✨ Features"}
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <span className="text-4xl">🤖</span>
            <div>
              <h4 className={`font-bold text-lg font-mono mb-2 ${darkMode ? "text-green-300" : "text-gray-900"}`}>
                {darkMode ? "[AI-POWERED]" : "AI-Powered Search"}
              </h4>
              <p className={`text-base font-mono ${darkMode ? "text-green-600" : "text-gray-600"}`}>
                {darkMode ? "# " : ""}Natural language understanding using ML
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-4xl">⚡</span>
            <div>
              <h4 className={`font-bold text-lg font-mono mb-2 ${darkMode ? "text-green-300" : "text-gray-900"}`}>
                {darkMode ? "[INSTANT]" : "Instant Results"}
              </h4>
              <p className={`text-base font-mono ${darkMode ? "text-green-600" : "text-gray-600"}`}>
                {darkMode ? "# " : ""}Fast semantic search with vector embeddings
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-4xl">📚</span>
            <div>
              <h4 className={`font-bold text-lg font-mono mb-2 ${darkMode ? "text-green-300" : "text-gray-900"}`}>
                {darkMode ? "[600+ COMMANDS]" : "600+ Commands"}
              </h4>
              <p className={`text-base font-mono ${darkMode ? "text-green-600" : "text-gray-600"}`}>
                {darkMode ? "# " : ""}Comprehensive Linux command database
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-4xl">💡</span>
            <div>
              <h4 className={`font-bold text-lg font-mono mb-2 ${darkMode ? "text-green-300" : "text-gray-900"}`}>
                {darkMode ? "[LEARN]" : "Learn by Example"}
              </h4>
              <p className={`text-base font-mono ${darkMode ? "text-green-600" : "text-gray-600"}`}>
                {darkMode ? "# " : ""}See command outputs and documentation
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={`${darkMode ? "bg-gray-950 border-green-700" : "bg-white border-gray-200"} rounded-lg border-2 shadow-xl p-8`}>
        <h3 className={`text-2xl font-bold mb-6 font-mono ${darkMode ? "text-green-400" : "text-gray-900"}`}>
          {darkMode ? "[TRY THESE EXAMPLES]" : "💬 Try these examples"}
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {examples.map((example, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg text-base font-mono ${darkMode ? "bg-black text-green-400 border-2 border-green-800" : "bg-gray-50 text-gray-700 border border-gray-200"}`}
            >
              {darkMode ? "$ " : "\""}{example}{darkMode ? "" : "\""}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
