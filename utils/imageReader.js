async function extractNumbersFromImages(imageFiles) {
  const allExtractedText = [];
  
  for (const file of imageFiles) {
    try {
      const base64 = await fileToBase64(file);
      const extractedText = await readImageWithAI(base64);
      if (extractedText) {
        allExtractedText.push(extractedText);
      }
    } catch (error) {
      console.error('Error processing image:', file.name, error);
    }
  }
  
  return allExtractedText.join('\n');
}

async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function readImageWithAI(base64Image) {
  const systemPrompt = `You are an expert at reading text and numbers from images. Your task is to extract all text that follows the format XXX-NNrNNrNN... from the image.

Rules:
- Look for patterns like: 305-130r20, 203-10r20r30, etc.
- Extract ALL such patterns you find in the image
- Output ONLY the extracted patterns, one per line
- If the image is blurry or unclear, do your best to read the numbers accurately
- If you cannot find any valid patterns, return empty string`;

  const userPrompt = `Please read this image and extract all numbers in the format XXX-NNrNN. The image may be blurry or unclear, but try your best to read the numbers accurately.`;

  try {
    const response = await invokeAIAgent(systemPrompt, userPrompt);
    return response.trim();
  } catch (error) {
    console.error('AI reading error:', error);
    return '';
  }
}