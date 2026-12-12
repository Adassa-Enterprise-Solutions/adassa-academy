/**
 * Parse and validate the Jekyll-generated search documents.
 */
export function parseSearchDocuments(json) {
    const documents = JSON.parse(json);

    if (!Array.isArray(documents)) {
        throw new TypeError('Search data must be an array.');
    }

    documents.forEach((item, index) => {
        if (
                !item ||
                typeof item !== 'object' ||
                !['id', 'url', 'title', 'body'].every(
                key => Object.hasOwn(item, key)
        )
                ) {
            throw new TypeError(
                    `Search document at index ${index} is invalid.`
                    );
        }

        if (
                typeof item.url !== 'string' ||
                typeof item.title !== 'string' ||
                typeof item.body !== 'string'
                ) {
            throw new TypeError(
                    `Search document at index ${index} has invalid field types.`
                    );
        }
    });

    return documents;
}

/**
 * Accept only HTTP and HTTPS result URLs.
 */
export function isSafeSearchUrl(value, baseUrl = 'https://academy.adassa.com.jm/') {
    try {
        const url = new URL(value, baseUrl);

        return ['http:', 'https:'].includes(url.protocol);
    } catch {
        return false;
}
}

/**
 * Safely create a text element.
 */
function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    element.textContent = text;

    return element;
}

/**
 * Display search results.
 */
function renderResults(container, documents, results, term) {
    container.replaceChildren();

    const heading = createTextElement(
            'p',
            'lunrsearch-heading',
            `Search results for '${term}'`
            );

    const list = document.createElement('ul');

    container.append(heading, list);

    if (results.length === 0) {
        list.append(
                createTextElement(
                        'li',
                        'lunrsearchresult',
                        'No results found...'
                        )
                );

        return;
    }

    const documentsById = new Map(
            documents.map(item => [String(item.id), item])
            );

    results.forEach(result => {
        const searchDocument = documentsById.get(String(result.ref));

        if (!searchDocument || !isSafeSearchUrl(searchDocument.url, window.location.href)) {
            return;
        }

        const url = new URL(searchDocument.url, window.location.href);

        const item = document.createElement('li');
        item.className = 'lunrsearchresult';

        const link = document.createElement('a');
        link.href = url.href;

        const title = createTextElement(
                'span',
                'title',
                searchDocument.title || 'Untitled page'
                );

        const body = createTextElement(
                'span',
                'body',
                `${searchDocument.body.substring(0, 160)}...`
                );

        const displayedUrl = createTextElement(
                'span',
                'url',
                searchDocument.url
                );

        link.append(
                title,
                document.createElement('br'),
                body,
                document.createElement('br'),
                displayedUrl
                );

        item.append(link);
        list.append(item);
    });

    if (list.children.length === 0) {
        list.append(
                createTextElement(
                        'li',
                        'lunrsearchresult',
                        'No results found...'
                        )
                );
    }
}

/**
 * Initialize Lunr search when the search interface exists.
 */
export function initializeSearch() {
    const form = document.getElementById('lunrsearchform');
    const input = document.getElementById('lunrsearch');
    const resultsContainer = document.getElementById('lunrsearchresults');
    const dataElement = document.getElementById('lunr-search-documents');

    if (!form || !input || !resultsContainer || !dataElement) {
        return;
    }

    if (typeof globalThis.lunr !== 'function') {
        console.error('Lunr search library is not available.');
        return;
    }

    let documents;

    try {
        documents = parseSearchDocuments(dataElement.textContent);
    } catch (error) {
        console.error('Unable to read Lunr search data:', error);
        return;
    }

    const index = globalThis.lunr(function () {
        this.ref('id');
        this.field('title');
        this.field('body');

        documents.forEach(item => {
            this.add(item);
        });
    });

    form.addEventListener('submit', event => {
        event.preventDefault();

        const term = input.value.trim();

        if (!term) {
            resultsContainer.replaceChildren();
            return;
        }

        try {
            const results = index.search(term);

            renderResults(
                    resultsContainer,
                    documents,
                    results,
                    term
                    );
        } catch (error) {
            console.error('Lunr search failed:', error);

            resultsContainer.replaceChildren(
                    createTextElement(
                            'p',
                            'lunrsearch-error',
                            'Unable to process your search. Please check your search terms.'
                            )
                    );
        }
    });
}