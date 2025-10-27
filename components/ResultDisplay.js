function ResultDisplay({ result }) {
  try {
    if (result === null) {
      return null;
    }

    return (
      <div className="card bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)]" data-name="result-display" data-file="components/ResultDisplay.js">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-white bg-opacity-20 flex items-center justify-center">
            <div className="icon-check-circle text-xl text-white"></div>
          </div>
          <h2 className="text-xl font-semibold text-white">Result</h2>
        </div>
        
        <div className="mt-4 p-4 bg-white bg-opacity-20 rounded-lg">
          <p className="text-3xl font-bold text-white text-center">{result}</p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ResultDisplay component error:', error);
    return null;
  }
}