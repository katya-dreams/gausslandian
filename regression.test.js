import { test } from 'node:test';
import assert from 'node:assert/strict';
import { engToGauss, gaussToEng } from './translation.js'; 

// todo add more tests for various cases

test('translates English to Gauss', () => {
    const testCases = [
        { 
            input: 'version: 1.1.0',
            expected: '(22 2 ) !!9 1.1.0',
            settings: {
                "etg": {
                    "translate_numbers": false,
                }
            },
        },
        {
            input: 'reflection',
            expected: '(=25!6) (/18==)',
            settings: {},
        },
        {
            input: 'would it surprise you to learn that i am exhilarated and terrified? without you, there simply is no me.',
            expected: '(4-4!5)- 61 (/2 /2) 6 4 6-4 1- (92/1=)- 16/4 6 +x (1679-) (+//46) 1 +!2 (12 1 ) (2744/)- (4728/) 11 6-4! (16416)- (/7!/-) 6 6- x- x2.',
            settings: {},
        }
    ];
    for (const { input, expected, settings } of testCases) {
        const result = engToGauss(input, settings);
        assert.strictEqual(result, expected, `Expected "${expected}" but got "${result}" for input "${input}"`);
    }
});

test('translates Gauss to English', () => {
    const testCases = [
        { 
            input: '(/--2 ) (1/65-)-',
            expected: 'CONCIERGE,',
            settings: {
                "gte": {
                    exclude_numbers: true,
                }
            },
        }
    ];
    for (const { input, expected, settings } of testCases) {
        const result = gaussToEng(input, settings);
        for (let i = 0; i < result.length; i++) {
            assert.ok(result[i].includes(expected.at(i)), `Expected "${expected.at(i)}" to be included in "${result[i]}"`);
        }
    }
});