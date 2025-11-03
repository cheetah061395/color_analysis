chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'fetchImage') {
        // Create async function to handle the fetch operation
        const fetchImageAsync = async () => {
            try {
                const response = await fetch(request.itemImg);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const blob = await response.blob();
                
                // Create FileReader
                const reader = new FileReader();
                
                // Set up reader completion handler
                reader.onloadend = function () {
                    sendResponse({ imageURL: reader.result });
                };
                
                reader.onerror = function () {
                    sendResponse({ error: 'Failed to read image data' });
                };
                
                // Start reading blob as data URL
                reader.readAsDataURL(blob);
            } catch (error) {
                console.error('Error fetching image:', error);
                sendResponse({ error: error.message });
            }
        };
        
        // Execute the async function
        fetchImageAsync();
        
        return true;  // Keep message channel open
    }
});




