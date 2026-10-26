chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'fetchImage') {
        // Create async function to handle the fetch operation
        const fetchImageAsync = async () => {
            try {
                // Validate URL is from allowed shopping domains
                const allowedDomains = [
                    'amazon.com', 'amazon.co.uk', 'zara.com', 'hm.com', 'nordstrom.com', 'asos.com',
                    'target.com', 'macys.com', 'shopbop.com', 'net-a-porter.com', 'saksfifthavenue.com',
                    'walmart.com', 'kohls.com', 'jcpenney.com', 'forever21.com', 'gap.com', 'oldnavy.com',
                    'urbanoutfitters.com', 'anthropologie.com', 'shein.com', 'boohoo.com', 'prettylittlething.com',
                    'fashionnova.com', 'romwe.com', 'zaful.com', 'missguided.com', 'nastygal.com',
                    'lululemon.com', 'nike.com', 'adidas.com', 'athleta.com', 'aloyoga.com', 'outdoorvoices.com',
                    'underarmour.com', 'girlfriend.com', 'gymshark.com', 'beyondyoga.com', 'bloomingdales.com',
                    'bergdorfgoodman.com', 'neimanmarcus.com', 'nordstromrack.com', 'saksoff5th.com',
                    'ssense.com', 'farfetch.com', 'mytheresa.com', 'matchesfashion.com', 'freepeople.com',
                    'revolve.com', 'reformation.com', 'everlane.com', 'madewell.com', 'jcrew.com',
                    'bananarepublic.com', 'anntaylor.com', 'loft.com', 'express.com', 'etsy.com',
                    'poshmark.com', 'thredup.com', 'therealreal.com', 'vestiairecollective.com',
                    'renttherunway.com', 'stitchfix.com', 'trunkclub.com', 'goop.com', 'uniqlo.com',
                    'zalando.com', 'stories.com', 'cosstores.com', 'arket.com', 'mango.com', 'topshop.com',
                    'ganni.com', 'sezane.com', 'talbots.com', 'chicos.com', 'whbm.com', 'eileenfisher.com',
                    'coldwatercreek.com', 'softroseclothing.com', 'aritzia.com', 'realisationpar.com',
                    'staud.clothing', 'shopredress.com', 'shopspring.com', '24s.com', 'luisaviaroma.com',
                    'theoutnet.com', 'modaoperandi.com', 'tjmaxx.com', 'marshalls.com', 'gilt.com',
                    'rue21.com', 'charlotterusse.com', 'rainbowshops.com', 'macysstyle.com', 'jcpstyle.com',
                    'dsw.com', 'payless.com', 'shoedazzle.com', 'justfab.com'
                ];
                
                let isValidDomain = false;
                try {
                    const url = new URL(request.itemImg);
                    isValidDomain = allowedDomains.some(domain => 
                        url.hostname.includes(domain) || url.hostname.endsWith(domain)
                    );
                } catch (urlError) {
                    sendResponse({ error: 'Invalid URL format' });
                    return;
                }
                
                if (!isValidDomain) {
                    sendResponse({ error: 'URL not from allowed shopping domain' });
                    return;
                }
                
                const response = await fetch(request.itemImg);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                // Validate content type is image
                const contentType = response.headers.get('content-type');
                if (!contentType || !contentType.startsWith('image/')) {
                    sendResponse({ error: 'Response is not an image' });
                    return;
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
                sendResponse({ error: error.message });
            }
        };
        
        // Execute the async function
        fetchImageAsync();
        
        return true;  // Keep message channel open
    }
});




