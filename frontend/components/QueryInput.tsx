interface QueryInputProps {
  query: string;
  setQuery: (value: string) => void;
  onSearch: () => void;
  loading: boolean;
  darkMode: boolean;
}

export default function QueryInput({ query, setQuery, onSearch, loading, darkMode }: QueryInputProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSearch();
    }
  };

  return (
    <div className={`${darkMode ? "bg-gray-950 border-green-700" : "bg-white border-gray-300"} rounded-lg border-2 p-6 shadow-2xl`}>
      <label htmlFor="query" className={`block text-lg font-mono font-semibold mb-3 ${darkMode ? "text-green-400" : "text-gray-700"}`}>
        {darkMode ? "$ " : ""}Ask a Linux question
      </label>
      <div className="flex gap-4">
        <input
          id="query"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="e.g., How do I check disk space?"
          className={`flex-1 px-5 py-4 text-lg rounded-lg border-2 focus:ring-2 outline-none transition-all font-mono ${
            darkMode 
              ? "bg-black border-green-700 text-green-400 placeholder-green-900 focus:ring-green-500 focus:border-green-500" 
              : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-indigo-500 focus:border-indigo-500"
          }`}
          disabled={loading}
        />
        <button
          onClick={onSearch}
          disabled={loading || !query.trim()}
          className={`px-8 py-4 text-lg rounded-lg font-mono font-bold transition-all ${
            darkMode
              ? "bg-green-700 text-black hover:bg-green-600 disabled:bg-gray-800 disabled:text-gray-600 border-2 border-green-600"
              : "bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-400"
          } disabled:cursor-not-allowed`}
        >
          {loading ? "[SEARCHING...]" : "[SEARCH]"}
        </button>
      </div>
      <p className={`text-sm mt-3 font-mono ${darkMode ? "text-green-700" : "text-gray-500"}`}>
        {darkMode ? "# " : ""}Press Enter to search
      </p>
    </div>
  );
}
