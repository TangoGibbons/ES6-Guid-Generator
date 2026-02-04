/*
 * Developed by Tom Gibbons for public use in accordance to the
 * rights of use agreement set forth by the npm Open-Source Terms
 *
 * @author: tgibbons
*/

/*
 * This is a self-contained ES6 module for generating RFC4122 v4 GUIDs.
 *
 * Design goals:
 * - Small, explicit public API
 * - No external npm dependencies
 * - Predictable behavior for testability
 * - generateGuid() ALWAYS returns a valid, non-empty v4 GUID
 * - emptyGuid() provides an explicit all-zero sentinel value
 * 
 * NOTE: This module targets Node.js and uses the built-in crypto module.
 *
 * Public API:
 * - generateGuid() - Returns a random guid
 * - generateEmptyGuid() - Returns an empty guid
 * - isGuidV4() - Used for testing, available for public use
 * - isEmptyGuid() - User for testing, available for public use
 * 
 */

import crypto from 'crypto';
const validGuidRegEx = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const emptyGuid = '00000000-0000-0000-0000-000000000000';


// PUBLIC METHOD: generate RFC4122 v4 GUID
export function generateGuid() {
    const bytes = Uint8Array.from(crypto.randomBytes(16));

    // RFC4122 v4 requirements
    bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
    bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 10xx

    const hex = bytesToHex(bytes);

    return (
        hex.slice(0, 8)  + '-' +
        hex.slice(8, 12) + '-' +
        hex.slice(12, 16)+ '-' +
        hex.slice(16, 20)+ '-' +
        hex.slice(20, 32)
    );
}


// PUBLIC METHOD: return an all-zero GUID sentinel
export function generateEmptyGuid() {
    return emptyGuid;
}


// PUBLIC METHOD: validate RFC4122 v4 GUID
export function isGuidV4(value) {
    if (typeof value !== 'string') {
        return false;
    }

    return validGuidRegEx.test(value);
}


// PUBLIC METHOD: identify empty GUID
export function isEmptyGuid(value) {
    return value === emptyGuid;
}


// PRIVATE: bytes → hex string
function bytesToHex(bytes) {
    let hex = '';
    for (let i = 0; i < bytes.length; i++) {
        hex += bytes[i].toString(16).padStart(2, '0');
    }
    return hex;
}
