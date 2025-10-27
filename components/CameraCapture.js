function CameraCapture({ onCapture, capturedImage, onExtractNumbers, onAutoCalculate }) {
  try {
    const fileInputRef = React.useRef(null);
    const [isProcessing, setIsProcessing] = React.useState(false);

    const handleCapture = async (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = async () => {
          onCapture(reader.result);
          
          // Auto-read numbers from captured image
          setIsProcessing(true);
          try {
            const extractedText = await readImageWithAI(reader.result);
            if (extractedText) {
              onExtractNumbers(extractedText);
              // Auto calculate after extraction
              onAutoCalculate(extractedText);
            }
          } catch (error) {
            console.error('Error reading captured image:', error);
          }
          setIsProcessing(false);
        };
        reader.readAsDataURL(file);
      }
    };

    const handleClick = () => {
      fileInputRef.current.click();
    };

    return (
      <div className="card" data-name="camera-capture" data-file="components/CameraCapture.js">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <div className="icon-camera text-xl text-[var(--primary-color)]"></div>
          Capture Picture
        </h2>
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleCapture}
          className="hidden"
        />
        
        <button onClick={handleClick} className="btn-primary w-full mb-4" disabled={isProcessing}>
          <span className="flex items-center justify-center gap-2">
            <div className="icon-camera text-lg"></div>
            {isProcessing ? 'Processing...' : 'Take Photo'}
          </span>
        </button>

        {capturedImage && (
          <div className="mt-4">
            <img src={capturedImage} alt="Captured" className="w-full rounded-lg shadow-md" />
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('CameraCapture component error:', error);
    return null;
  }
}
