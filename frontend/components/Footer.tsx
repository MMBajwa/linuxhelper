interface FooterProps {
  darkMode: boolean;
}

export default function Footer({ darkMode }: FooterProps) {
  return (
    <footer className={`${darkMode ? "bg-gray-950 border-green-900 text-green-600" : "bg-white border-gray-200 text-gray-600"} border-t-2 py-6`}>
      <div className="container mx-auto px-6 text-center max-w-7xl font-mono">
        <p className="text-lg">
          {darkMode ? "$ " : ""}Made with ❤️ for Linux learners | Final Year Project 2026
        </p>
        <p className="text-base mt-2 opacity-75">
          {darkMode ? "# " : ""}Powered by Machine Learning & Natural Language Processing
        </p>
      </div>
    </footer>
  );
}
