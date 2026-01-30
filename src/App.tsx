function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center mb-4 text-slate-800">
          The QA Tester's Gauntlet
        </h1>
        <p className="text-center text-slate-600 mb-8 text-lg">
          A comprehensive testing ground for automation and QA practice
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href="/index.html"
            className="block p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            <h2 className="text-2xl font-bold text-white mb-2">Dashboard</h2>
            <p className="text-blue-100">
              Test execution logs, hover gallery, and redirect challenges
            </p>
          </a>

          <a
            href="/forms.html"
            className="block p-6 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            <h2 className="text-2xl font-bold text-white mb-2">The Form Factory</h2>
            <p className="text-green-100">
              15+ input types including validation and character counters
            </p>
          </a>

          <a
            href="/interactive.html"
            className="block p-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            <h2 className="text-2xl font-bold text-white mb-2">Dynamic Events</h2>
            <p className="text-purple-100">
              Progress bars, counters, shadow DOM, and dynamic content
            </p>
          </a>

          <a
            href="/data-vault.html"
            className="block p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            <h2 className="text-2xl font-bold text-white mb-2">The Data Vault</h2>
            <p className="text-orange-100">
              Pagination, infinite scroll, and metadata scraping challenges
            </p>
          </a>
        </div>

        <div className="mt-8 p-6 bg-slate-50 rounded-xl border-2 border-slate-200">
          <h3 className="text-xl font-semibold text-slate-800 mb-3">Features</h3>
          <ul className="space-y-2 text-slate-600">
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">✓</span>
              All interactive elements have id, name, and data-testid attributes
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">✓</span>
              Clean, card-based layouts with distinct borders
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">✓</span>
              Built with vanilla HTML5, CSS3, and JavaScript
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">✓</span>
              Perfect for Selenium, Playwright, Cypress, and other automation tools
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
