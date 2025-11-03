// Modern Chrome Extension Popup - Vanilla JS
class SeasonFilterPopup {
    constructor() {
        this.currentFilter = 'all';
        this.statusElement = document.getElementById('status');
        this.refreshButton = document.getElementById('refresh-analysis');
        
        this.init();
    }

    async init() {
        // Load saved filter preference
        await this.loadSavedFilter();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Show initial status
        this.updateStatus('Ready');
    }

    setupEventListeners() {
        // Radio button changes - auto-apply filter when season is selected
        document.querySelectorAll('input[name="seasonFilter"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.currentFilter = e.target.value;
                this.saveFilterPreference();
                
                // Automatically apply filter when season is selected
                this.applyFilter();
            });
        });

        // Refresh analysis button
        this.refreshButton.addEventListener('click', () => {
            this.refreshAnalysis();
        });
    }

    async loadSavedFilter() {
        // Always start with "Show All Seasons" on page refresh
        this.currentFilter = 'all';
        
        // Set the "Show All Seasons" radio button as checked
        const allRadio = document.querySelector('input[value="all"]');
        if (allRadio) {
            allRadio.checked = true;
        }
        
        // Clear any previously saved filter in storage
        try {
            await chrome.storage.sync.set({ seasonFilter: 'all' });
        } catch (error) {
            console.error('Error clearing saved filter:', error);
        }
    }

    async saveFilterPreference() {
        try {
            await chrome.storage.sync.set({ seasonFilter: this.currentFilter });
        } catch (error) {
            console.error('Error saving filter preference:', error);
        }
    }

    async applyFilter() {
        this.updateStatus('Applying filter...', 'loading');
        this.setButtonsLoading(true);

        try {
            // Get current active tab
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (!tab) {
                throw new Error('No active tab found');
            }

            console.log('Sending filter message:', this.currentFilter, 'to tab:', tab.id);

            // Send message to content script
            const response = await chrome.tabs.sendMessage(tab.id, {
                action: 'applySeasonFilter',
                filter: this.currentFilter
            });

            console.log('Filter response:', response);

            // Success feedback
            const filterText = this.currentFilter === 'all' ? 'all seasons' : this.currentFilter;
            this.updateStatus(`Showing ${filterText}`, 'success');
            
            // Auto-hide success message after 2 seconds
            setTimeout(() => {
                this.updateStatus('Ready');
            }, 2000);

        } catch (error) {
            console.error('Error applying filter:', error);
            
            // Check if it's a content script not found error
            if (error.message.includes('Could not establish connection')) {
                this.updateStatus('Content script not loaded', 'error');
            } else {
                this.updateStatus('Error applying filter', 'error');
            }
            
            // Auto-hide error message after 3 seconds
            setTimeout(() => {
                this.updateStatus('Ready');
            }, 3000);
        } finally {
            this.setButtonsLoading(false);
        }
    }

    async refreshAnalysis() {
        this.updateStatus('Refreshing analysis...', 'loading');
        this.setButtonsLoading(true);

        try {
            // Get current active tab
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (!tab) {
                throw new Error('No active tab found');
            }

            // Send message to content script to refresh
            await chrome.tabs.sendMessage(tab.id, {
                action: 'refreshAnalysis'
            });

            this.updateStatus('Analysis refreshed!', 'success');
            
            // Auto-hide success message
            setTimeout(() => {
                this.updateStatus('Ready');
            }, 2000);

        } catch (error) {
            console.error('Error refreshing analysis:', error);
            this.updateStatus('Error refreshing', 'error');
            
            setTimeout(() => {
                this.updateStatus('Ready');
            }, 3000);
        } finally {
            this.setButtonsLoading(false);
        }
    }

    updateStatus(message, type = 'default') {
        this.statusElement.textContent = message;
        
        // Remove existing status classes
        this.statusElement.className = this.statusElement.className
            .replace(/text-\w+-\d+/g, '')
            .trim();
        
        // Add appropriate color class
        switch (type) {
            case 'loading':
                this.statusElement.classList.add('text-blue-600');
                break;
            case 'success':
                this.statusElement.classList.add('text-green-600');
                break;
            case 'error':
                this.statusElement.classList.add('text-red-600');
                break;
            default:
                this.statusElement.classList.add('text-slate-500');
        }
    }

    setButtonsLoading(loading) {
        if (loading) {
            this.refreshButton.disabled = true;
            this.refreshButton.style.opacity = '0.6';
            this.refreshButton.style.cursor = 'not-allowed';
        } else {
            this.refreshButton.disabled = false;
            this.refreshButton.style.opacity = '1';
            this.refreshButton.style.cursor = 'pointer';
        }
    }
}

// Initialize popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SeasonFilterPopup();
});

// Handle extension errors gracefully
window.addEventListener('error', (event) => {
    console.error('Popup error:', event.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    event.preventDefault();
});