
/*
    Password Strength Research
    zxcvbn Password Checker

    This module uses the zxcvbn library
    to estimate password strength.
*/

// Import the zxcvbn library
import zxcvbn from "zxcvbn";


// Main analysis function
export function analyzePasswordZxcvbn(password) {

    // Validate the input
    if (typeof password !== "string") {
        throw new TypeError("Password must be a string.");
    }

    // Analyse the password using zxcvbn
    const analysis = zxcvbn(password);


    // Convert the numerical score into a label
    const scoreLabels = [
        "Very weak",
        "Weak",
        "Fair",
        "Strong",
        "Very strong"
    ];

    // Return the analysis results
    return {
        score: analysis.score,

        strength: scoreLabels[analysis.score],

        guesses: analysis.guesses,

        warning: analysis.feedback.warning,

        suggestions: analysis.feedback.suggestions,

        crackTimes: analysis.crack_times_display
    };
}
