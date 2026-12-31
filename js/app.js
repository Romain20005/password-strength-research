
/*
    Password Strength Research
    Main Application

    This file connects both password checkers
    to the user interface.
*/

// Import both password analysis modules
import { analyzePasswordRules } from "./ruleChecker.js";

import { analyzePasswordZxcvbn } from "./zxcvbnChecker.js";


// Select HTML elements
const passwordForm = document.getElementById("passwordForm");

const passwordInput = document.getElementById("password");

const ruleResult = document.getElementById("ruleResult");

const zxcvbnResult = document.getElementById("zxcvbnResult");


// Handle form submission
passwordForm.addEventListener("submit", (event) => {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Get the password entered by the user
    const password = passwordInput.value;


    // Analyse using Checker A
    const ruleAnalysis = analyzePasswordRules(password);


    // Analyse using Checker B
    const zxcvbnAnalysis = analyzePasswordZxcvbn(password);


    // Get detected character types
    const detectedTypes = Object.entries(ruleAnalysis.characterTypes)
        .filter(([type, isPresent]) => isPresent)
        .map(([type]) => type);


    // Display Checker A results
    ruleResult.textContent = [
        `Length: ${ruleAnalysis.length} characters`,
        `Character types: ${detectedTypes.join(", ") || "None"}`,
        `Common password: ${ruleAnalysis.isCommonPassword ? "Yes" : "No"}`,
        `Repeated characters: ${ruleAnalysis.hasRepeatedCharacters ? "Yes" : "No"}`,
        `Sequential pattern: ${ruleAnalysis.hasSequentialPattern ? "Yes" : "No"}`
    ].join("\n");


    // Display Checker B results
    zxcvbnResult.textContent = [
        `Strength: ${zxcvbnAnalysis.strength}`,
        `Score: ${zxcvbnAnalysis.score}/4`,
        `Estimated guesses: ${zxcvbnAnalysis.guesses.toLocaleString()}`,
        `Warning: ${zxcvbnAnalysis.warning || "None"}`,
        `Suggestions: ${zxcvbnAnalysis.suggestions.join("; ") || "None"}`
    ].join("\n");

});
