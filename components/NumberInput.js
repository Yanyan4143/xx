function NumberInput({ value, onChange, onCalculate }) {
  try {
    const handleInputChange = (e) => {
      const text = e.target.value;
      onChange(text);

      // Auto calculate instantly when user types or pastes
      const result = calculateExpression(text);
      onCalculate(result);
    };

    return (
      <div className="card" data-name="number-input">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <div className="icon-calculator text-xl text-[var(--accent-color)]"></div>
          Number Input
        </h2>
        
        <textarea
          value={value}
          onChange={handleInputChange}
          placeholder="Paste numbers here..."
          className="input-field mb-4 font-mono text-lg"
          rows="5"
        />

        <div className="mt-2 text-sm text-gray-600">
          <p className="font-medium mb-2">Instructions:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Paste or type any format (e.g. 226 5 270 5 702 5 ...)</li>
            <li>Result auto-calculates instantly</li>
            <li>Supports 'r', spaces, and dash formats</li>
          </ul>
        </div>
      </div>
    );
  } catch (error) {
    console.error("NumberInput component error:", error);
    return null;
  }
}
