"use client";

import { useState } from "react";
import QueryInput from "./QueryInput";
import CommandCard from "./CommandCard";
import WelcomeScreen from "./WelcomeScreen";

interface Command {
  command: string;
  description: string;
  category: string;
  example_output?: string;
  man_reference?: string;
  ai_suggestion?: {
    original?: string;
    suggested: string;
    reason: string;
  };
}

interface Tip {
  icon: string;
  title: string;
  message: string;
}

interface ChatInterfaceProps {
  darkMode: boolean;
}

export default function ChatInterface({ darkMode }: ChatInterfaceProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Command[]>([]);
  const [tips, setTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setHasSearched(true);
    setTips([]);

    try {
      const response = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch results");
      }

      const data = await response.json();
      setResults(data.results || []);
      setTips(data.tips || []);
    } catch (err) {
      setError("Failed to connect to the backend. Make sure the API is running on http://localhost:8000");
      setResults([]);
      setTips([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <QueryInput
        query={query}
        setQuery={setQuery}
        onSearch={handleSearch}
        loading={loading}
        darkMode={darkMode}
      />

      {error && (
        <div className={`p-4 rounded-lg ${darkMode ? "bg-red-900/30 border-red-700 text-red-300" : "bg-red-50 border-red-200 text-red-700"} border`}>
          <p className="font-medium">Error</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}

      {!hasSearched && !loading && <WelcomeScreen darkMode={darkMode} />}

      {loading && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className={`text-6xl mb-6 ${darkMode ? "text-green-400" : "text-indigo-600"}`}>
            {darkMode ? "⚙" : "🔄"}
          </div>
          <p className={`text-2xl font-mono font-bold ${darkMode ? "text-green-400" : "text-gray-600"}`}>
            {darkMode ? "[SEARCHING...]" : "Searching for commands..."}
          </p>
        </div>
      )}

      {/* AI Tips Section */}
      {!loading && tips.length > 0 && (
        <div className="space-y-4">
          {tips.map((tip, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg border-2 ${
                darkMode
                  ? "bg-blue-900/10 border-blue-700"
                  : "bg-blue-50 border-blue-300"
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{tip.icon}</span>
                <div>
                  <h4 className={`font-bold text-xl font-mono mb-2 ${darkMode ? "text-blue-400" : "text-blue-700"}`}>
                    {darkMode ? `[${tip.title.toUpperCase()}]` : tip.title}
                  </h4>
                  <p className={`text-lg font-mono ${darkMode ? "text-blue-300" : "text-gray-700"}`}>
                    {darkMode ? "# " : ""}{tip.message}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && hasSearched && results.length === 0 && !error && (
        <div className={`text-center py-16 ${darkMode ? "text-green-500" : "text-gray-600"}`}>
          <p className="text-2xl font-mono font-bold mb-3">
            {darkMode ? "[NO RESULTS FOUND]" : "No commands found for your query."}
          </p>
          <p className="text-lg font-mono">
            {darkMode ? "# " : ""}Try rephrasing your question or use different keywords.
          </p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="space-y-6">
          <h2 className={`text-2xl font-bold font-mono ${darkMode ? "text-green-400" : "text-gray-900"}`}>
            {darkMode ? `[FOUND ${results.length} COMMAND${results.length > 1 ? "S" : ""}]` : `Found ${results.length} relevant command${results.length > 1 ? "s" : ""}`}
          </h2>
          {results.map((cmd, index) => (
            <CommandCard key={index} command={cmd} darkMode={darkMode} />
          ))}
        </div>
      )}
    </div>
  );
}
