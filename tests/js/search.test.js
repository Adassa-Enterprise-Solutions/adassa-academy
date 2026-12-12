import test from 'node:test';
import assert from 'node:assert/strict';

import {
parseSearchDocuments,
        isSafeSearchUrl
        } from '../../assets/js/features/search/search.js';

test('parses a valid search document array', () => {
    const json = JSON.stringify([
        {
            id: 0,
            url: 'https://academy.adassa.com.jm/about/',
            title: 'About the Academy',
            body: 'Educational resources and learning.'
        }
    ]);

    const documents = parseSearchDocuments(json);

    assert.equal(documents.length, 1);
    assert.equal(documents[0].title, 'About the Academy');
});

test('accepts an empty search document array', () => {
    assert.deepEqual(parseSearchDocuments('[]'), []);
});

test('rejects malformed JSON', () => {
    assert.throws(
            () => parseSearchDocuments('{invalid json}'),
            SyntaxError
            );
});

test('rejects a non-array search index', () => {
    assert.throws(
            () => parseSearchDocuments('{"id": 1}'),
            TypeError
            );
});

test('rejects documents missing required fields', () => {
    const json = JSON.stringify([
        {
            id: 0,
            url: '/about/',
            title: 'About the Academy'
        }
    ]);

    assert.throws(
            () => parseSearchDocuments(json),
            TypeError
            );
});

test('rejects documents with invalid field types', () => {
    const json = JSON.stringify([
        {
            id: 0,
            url: 123,
            title: 'About the Academy',
            body: 'Educational resources.'
        }
    ]);

    assert.throws(
            () => parseSearchDocuments(json),
            TypeError
            );
});

test('accepts HTTPS search result URLs', () => {
    assert.equal(
            isSafeSearchUrl('https://academy.adassa.com.jm/about/'),
            true
            );
});

test('accepts HTTP search result URLs', () => {
    assert.equal(
            isSafeSearchUrl('http://academy.adassa.com.jm/about/'),
            true
            );
});

test('accepts relative search result URLs', () => {
    assert.equal(
            isSafeSearchUrl('/about/'),
            true
            );
});

test('rejects javascript URLs', () => {
    assert.equal(
            isSafeSearchUrl('javascript:alert(1)'),
            false
            );
});

test('rejects data URLs', () => {
    assert.equal(
            isSafeSearchUrl('data:text/html,test'),
            false
            );
});

test('rejects invalid URLs', () => {
    assert.equal(
            isSafeSearchUrl('http://[invalid'),
            false
            );
});