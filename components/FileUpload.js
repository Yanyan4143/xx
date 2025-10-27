function FileUpload({ onUpload, files, onExtractNumbers, onAutoCalculate }) {
  try {
    const [isProcessing, setIsProcessing] = React.useState(false);

    const handleFileChange = (e) => {
      const selectedFiles = Array.from(e.target.files);
      onUpload([...files, ...selectedFiles]);
    };

    const removeFile = (index) => {
      const newFiles = files.filter((_, i) => i !== index);
      onUpload(newFiles);
    };

    const handleExtractNumbers = async () => {
      if (files.length === 0) return;
      
      setIsProcessing(true);
      try {
        const imageFiles = files.filter(f => f.type.startsWith('image/'));
        const results = await extractNumbersFromImages(imageFiles);
        onExtractNumbers(results);
        // Auto calculate after extraction
        onAutoCalculate(results);
      } catch (error) {
        console.error('Error extracting numbers:', error);
        alert('Error reading images. Please try again.');
      }
      setIsProcessing(false);
    };

    return (
      <div className="card" data-name="file-upload" data-file="components/FileUpload.js">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <div className="icon-upload text-xl text-[var(--secondary-color)]"></div>
          Upload Files
        </h2>
        
        <label className="btn-primary w-full cursor-pointer block text-center mb-3">
          <span className="flex items-center justify-center gap-2">
            <div className="icon-file-plus text-lg"></div>
            Select Files
          </span>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {files.length > 0 && (
          <>
            <button 
              onClick={handleExtractNumbers}
              disabled={isProcessing}
              className="w-full py-3 bg-[var(--secondary-color)] text-white rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 mb-3"
            >
              {isProcessing ? 'Reading Images...' : 'Read Numbers from Images'}
            </button>

            <div className="mt-2 space-y-2">
              {files.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="icon-image text-lg text-gray-600"></div>
                    <span className="text-sm truncate">{file.name}</span>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    <div className="icon-x text-lg"></div>
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    );
  } catch (error) {
    console.error('FileUpload component error:', error);
    return null;
  }
}
