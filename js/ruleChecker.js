
/*
    Password Strength Research
    Rule-based Password Checker

    This module analyses password characteristics
    using predefined rules.
*/

// Common weak password examples
const commonPasswords = [
    "password",
    "123456",
    "qwerty",
    "letmein",
    "welcome",
    "admin",
    "iloveyou"
];

// Detect predictable sequences
const sequentialPatterns = [
    "0123",
    "1234",
    "2345",
    "3456",
    "4567",
    "5678",
    "6789",
    "abcd",
    "bcde",
    "cdef",
    "wxyz",
    "9876",
    "8765",
    "7654",
    "dcba",
    "zyxw"
];

// Main analysis function
export function analyzePasswordRules(password) {

    // Check whether the input is valid
    if (typeof password !== "string") {
        throw new TypeError("Password must be a string.");
    }

    // Check password length
    const length = password.length;

    // Check for common passwords
    const isCommonPassword =
        commonPasswords.includes(password.toLowerCase());

    // Check for three or more consecutive identical characters
    const hasRepeatedCharacters =
        /(.)\1{2,}/u.test(password);

    // Check for predictable sequential patterns
    const lowerCasePassword = password.toLowerCase();

    const hasSequentialPattern =
        sequentialPatterns.some(pattern =>
            lowerCasePassword.includes(pattern)
        );

    // Check character variety
    const characterTypes = {
        lowercase: /\p{Ll}/u.test(password),
        uppercase: /\p{Lu}/u.test(password),
        numbers: /\p{N}/u.test(password),
        symbols: /[^\p{L}\p{N}\s]/u.test(password)
    };

   // Count the number of character types
const characterTypeCount =
    Object.values(characterTypes).filter(Boolean).length;

    // Calculate the character variety score
const varietyScore = characterTypeCount;

// Calculate the length score
let lengthScore = 0;

if (length >= 16) {
    lengthScore = 3;
} else if (length >= 12) {
    lengthScore = 2;
} else if (length >= 8) {
    lengthScore = 1;
}

    // Return the analysis results
   return {
    length,
    lengthScore,
    varietyScore,
    isCommonPassword,
    hasRepeatedCharacters,
    hasSequentialPattern,
    characterTypes,
    characterTypeCount
};
}
