/*
 * Developed by Tom Gibbons for public use in accordance to the
 * rights of use agreement set forth by the npm Open-Source Terms
 *
 * @author: tgibbons
*/

/*
 * Tests for GUID Module
 *
 */

import * as guid from './tango-es6-guid-generator.js';

const testLoopCount = 200;


// Test generate GUID
test('generateGuid returns a valid v4 GUID', () => {

    const id = guid.generateGuid();

    expect(typeof id).toBe('string');
    expect(id.length).toBe(36);
    expect(guid.isGuidV4(id)).toBe(true);
});


// Ensure duplicate GUIDs aren't created
test('generateGuid generates unique GUIDs', () => {

    const existingGuids = new Set();

    for (let i = 0; i < testLoopCount; i++) {
        const generatedGuid = guid.generateGuid();
        expect(existingGuids.has(generatedGuid)).toBe(false);
        existingGuids.add(generatedGuid);
    }
});


// Verify version and variant bits
test('generateGuid sets correct version and variant', () => {
    
    const id = guid.generateGuid();

    const versionChar = id.split('-')[2][0];
    expect(versionChar).toBe('4');

    const variantChar = id.split('-')[3][0].toLowerCase();
    expect(['8', '9', 'a', 'b']).toContain(variantChar);
});


// generateGuid should never return emptyGUID
test('generateGuid never returns empty GUID', () => {

    for (let i = 0; i < testLoopCount; i++) {

        const generatedGuid = guid.generateGuid();

        expect(generatedGuid).not.toBe(guid.generateEmptyGuid());
        expect(guid.isGuidV4(generatedGuid)).toBe(true);
    }
});


// Test emptyGuid
test('emptyGuid returns zeros', () => {
    
    const generatedGuid = guid.generateEmptyGuid();

    expect(guid.isGuidV4(generatedGuid)).toBe(false);
    expect(guid.isEmptyGuid(generatedGuid)).toBe(true);
});


// Test isEmptyGuid 
test('isEmptyGuid identifies empty GUID', () => {

    expect(guid.isEmptyGuid(guid.generateEmptyGuid())).toBe(true);
    expect(guid.isEmptyGuid(guid.generateGuid())).toBe(false);
});


// Test isValidGuid function
test('isGuidV4 fails on invalid values', () => {

    expect(guid.isGuidV4('')).toBe(false);
    expect(guid.isGuidV4(null)).toBe(false);
    expect(guid.isGuidV4('not-a-guid')).toBe(false);
    expect(guid.isGuidV4('00000000-0000-0000-0000-000000000000')).toBe(false);
    expect(guid.isGuidV4('00000000-0000-3000-8000-000000000000')).toBe(false);
    expect(guid.isGuidV4('00000000-0000-4000-7000-000000000000')).toBe(false);
});
