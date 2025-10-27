function calculateExpression(input) {
  try {
    if (!input || input.trim() === "") {
      return "";
    }

    // Normalize spaces
    const cleanInput = input.replace(/\s+/g, " ").trim();

    // Split into tokens (each number or group separated by spaces)
    const tokens = cleanInput.split(" ");

    let totalSum = 0;

    // Helper: add numbers in token like 8r6 or 12r10
    const sumToken = (token) => {
      const parts = token.split(/[rR]/).map(n => parseFloat(n));
      return parts.filter(n => !isNaN(n)).reduce((a, b) => a + b, 0);
    };

    for (let i = 0; i < tokens.length; i++) {
      const current = tokens[i];
      const next = tokens[i + 1];

      // If token is a 3-digit number, add next value(s)
      if (/^\d{3}$/.test(current) && next) {
        totalSum += sumToken(next);
      }
    }

    return totalSum === 0 ? "" : totalSum;
  } catch (err) {
    console.error("Calculation error:", err);
    return "Error";
  }
}
