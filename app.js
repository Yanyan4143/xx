function App() {
  try {
    const [numberInput, setNumberInput] = React.useState('');
    const [calculationResult, setCalculationResult] = React.useState(null);

    const handleCalculate = () => {
      const result = calculateExpression(numberInput);
      setCalculationResult(result);
    };

    return (
      <div className="min-h-screen py-6 px-4" data-name="app" data-file="app.js">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8 text-[var(--primary-color)]">
            Mobile Calculator
          </h1>

          <NumberInput 
            value={numberInput}
            onChange={setNumberInput}
            onCalculate={handleCalculate}
          />

          <ResultDisplay result={calculationResult} />
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">Please reload the page.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
