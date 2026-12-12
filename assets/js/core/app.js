import { initializeSearch } from '../features/search/search.js';

/**
 * Initialize application features available on the current page.
 */
export function initializeApp() {
    initializeSearch();
}
