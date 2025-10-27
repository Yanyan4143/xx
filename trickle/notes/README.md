# Mobile Calculator App

A mobile-friendly web application that combines camera capture, file upload, and number calculation features.

## Features

1. **Camera Capture**: 
   - Take photos directly from your mobile device
   - AI automatically reads and extracts numbers from captured photos
   - Automatically calculates and displays the result
2. **File Upload & AI Reading**: 
   - Upload multiple images
   - AI automatically reads numbers from images (even blurry ones)
   - Extracts text in format XXX-NNrNN
   - Automatically calculates and displays the total
3. **Number Calculator**: 
   - Input format: `XXX-NNrNNrNN...` (supports multiple numbers)
   - Supports multiple entries (one per line)
   - 3-digit numbers (like 203, 302, 303) are NOT included in calculation
   - Only numbers after dash separated by 'r' are added
   - Example: `203-10r20` calculates `10 + 20 = 30`
   - Example: `302-100r20` calculates `100 + 20 = 120`
   - Example: `304-50r30r10` calculates `50 + 30 + 10 = 90`
   - Example: `203-25r15r5r10` calculates `25 + 15 + 5 + 10 = 55`
   - Multiple entries: `305-130r20` + `305-150r20` = `320`

## Tech Stack

- React 18
- TailwindCSS
- Lucide Icons

## Usage

1. Click "Take Photo" to capture an image - AI will automatically read and calculate
2. Click "Select Files" to upload image files
3. Click "Read Numbers from Images" to extract text using AI and auto-calculate
4. Enter numbers manually or use AI-extracted text in the format `XXX-NNrNN` where:
   - XXX = first 3 digits (ignored)
   - NN = numbers to add (separated by 'r')
4. Click "Calculate" to see the result

## Last Updated

2025-10-27
