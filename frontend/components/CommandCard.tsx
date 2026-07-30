"use client";

import { useState } from "react";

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

interface CommandCardProps {
  command: Command;
  darkMode: boolean;
}

export default function CommandCard({ command, darkMode }: CommandCardProps) {
  const [copied, setCopied] = useState(false);
  const [copiedSuggestion, setCopiedSuggestion] = useState(false);

  const copyToClipboard = (text: string, isSuggestion = false) => {
    navigator.clipboard.writeText(text);
    if (isSuggestion) {
      setCopiedSuggestion(true);
      setTimeout(() => setCopiedSuggestion(false), 2000);
    } else {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getCategoryColor = (category: string) => {
    if (!darkMode) {
      const colors: Record<string, string> = {
        "Navigation": "bg-blue-100 text-blue-700 border-blue-300",
        "File Management": "bg-green-100 text-green-700 border-green-300",
        "System Info": "bg-purple-100 text-purple-700 border-purple-300",
        "Viewing": "bg-yellow-100 text-yellow-700 border-yellow-300",
        "Permissions": "bg-red-100 text-red-700 border-red-300",
        "Network": "bg-indigo-100 text-indigo-700 border-indigo-300",
        "Networking": "bg-indigo-100 text-indigo-700 border-indigo-300",
        "Package Management": "bg-pink-100 text-pink-700 border-pink-300",
        "Process": "bg-cyan-100 text-cyan-700 border-cyan-300",
      };
      return colors[category] || "bg-gray-100 text-gray-700 border-gray-300";
    }
    return "bg-green-900/30 text-green-400 border-green-700";
  };

  return (
    <div className={`${darkMode ? "bg-gray-950 border-green-700" : "bg-white border-gray-200"} rounded-lg border-2 p-6 shadow-xl hover:shadow-2xl transition-all`}>
      <div className="flex items-start justify-between mb-4">
        <span className={`px-4 py-2 rounded-md text-base font-mono font-bold border-2 ${getCategoryColor(command.category)}`}>
          {darkMode ? `[${command.category.toUpperCase()}]` : command.category}
        </span>
        <button
          onClick={() => copyToClipboard(command.command)}
          className={`px-4 py-2 rounded-md text-base font-mono font-bold transition-all border-2 ${
            copied
              ? darkMode ? "bg-green-900/50 text-green-300 border-green-600" : "bg-green-100 text-green-700 border-green-400"
              : darkMode ? "bg-green-900/20 hover:bg-green-900/40 text-green-400 border-green-700" : "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300"
          }`}
        >
          {copied ? (darkMode ? "[✓ COPIED]" : "✓ Copied!") : (darkMode ? "[COPY]" : "📋 Copy")}
        </button>
      </div>

      <div className={`${darkMode ? "bg-black border-green-800" : "bg-gray-50 border-gray-300"} rounded-lg p-5 mb-4 font-mono text-xl border-2`}>
        <code className={darkMode ? "text-green-400" : "text-green-700"}>
          $ {command.command}
        </code>
      </div>

      <p className={`text-lg font-mono leading-relaxed ${darkMode ? "text-green-300" : "text-gray-700"} mb-4`}>
        {darkMode ? "# " : ""}{command.description}
      </p>

      {/* AI Suggestion Section */}
      {command.ai_suggestion && (
        <div className={`mt-5 p-5 rounded-lg border-2 ${
          darkMode 
            ? "bg-yellow-900/10 border-yellow-700" 
            : "bg-yellow-50 border-yellow-300"
        }`}>
          <div className="flex items-start gap-3 mb-3">
            <span className="text-3xl">🤖</span>
            <div className="flex-1">
              <h4 className={`font-bold text-lg mb-2 font-mono ${darkMode ? "text-yellow-400" : "text-yellow-700"}`}>
                {darkMode ? "[AI SUGGESTION]" : "AI Suggestion"}
              </h4>
              <p className={`text-base font-mono mb-4 ${darkMode ? "text-yellow-300" : "text-gray-700"}`}>
                {darkMode ? "# " : ""}{command.ai_suggestion.reason}
              </p>
              <div className="flex items-center gap-3">
                <div className={`${darkMode ? "bg-black border-yellow-800" : "bg-white border-yellow-300"} rounded-lg p-4 flex-1 font-mono text-lg border-2`}>
                  <code className={darkMode ? "text-yellow-400" : "text-yellow-700"}>
                    $ {command.ai_suggestion.suggested}
                  </code>
                </div>
                <button
                  onClick={() => copyToClipboard(command.ai_suggestion!.suggested, true)}
                  className={`px-4 py-3 rounded-md text-base font-mono font-bold whitespace-nowrap transition-all border-2 ${
                    copiedSuggestion
                      ? darkMode ? "bg-green-900/50 text-green-300 border-green-600" : "bg-green-100 text-green-700 border-green-400"
                      : darkMode ? "bg-yellow-700 hover:bg-yellow-600 text-black border-yellow-600" : "bg-yellow-600 hover:bg-yellow-700 text-white border-yellow-700"
                  }`}
                >
                  {copiedSuggestion ? (darkMode ? "[✓]" : "✓ Copied!") : (darkMode ? "[COPY]" : "📋 Copy")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {command.example_output && command.example_output !== "[No output if successful]" && command.example_output !== "[No output, changes directory]" && (
        <details className="mt-4">
          <summary className={`cursor-pointer text-base font-mono font-bold ${darkMode ? "text-green-400 hover:text-green-300" : "text-indigo-600 hover:text-indigo-700"} hover:underline`}>
            {darkMode ? "[VIEW EXAMPLE OUTPUT]" : "▶ View example output"}
          </summary>
          <div className={`mt-3 ${darkMode ? "bg-black border-green-800" : "bg-gray-50 border-gray-300"} rounded-lg p-4 font-mono text-base ${darkMode ? "text-green-500" : "text-gray-600"} border-2`}>
            <pre className="whitespace-pre-wrap">{command.example_output}</pre>
          </div>
        </details>
      )}

      {command.man_reference && (
        <a
          href={command.man_reference}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 mt-4 text-base font-mono font-bold ${darkMode ? "text-green-400 hover:text-green-300" : "text-indigo-600 hover:text-indigo-700"} hover:underline`}
        >
          {darkMode ? "[📖 MAN PAGE →]" : "📖 View manual page →"}
        </a>
      )}
    </div>
  );
}
