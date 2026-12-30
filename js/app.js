
/*
    Password Strength Research
    Main Application

    This file connects the user interface
    with the password analysis modules.
*/

// Import the rule-based password checker
import { analyzePasswordRules } from "./ruleChecker.js";

// Select HTML elements
const passwordForm = document.getElementById("passwordForm");

const passwordInput = document.getElementById("password");

const ruleResult = document.getElementById("ruleResult");

// Listen for form submission
passwordForm.addEventListener("submit", (event) => {

    // Prevent the browser from reloading the page
    event.preventDefault();

    // Get the password entered by the user
    const password = passwordInput.value;

    // Analyse the password using our own checker
    const result = analyzePasswordRules(password);

    // Get the detected character types
    const detectedTypes = Object.entries(result.characterTypes)
        .filter(([type, isPresent]) => isPresent)
        .map(([type]) => type);

    // Display the analysis results
    ruleResult.textContent = [
        `Length: ${result.length} characters`,
        `Character types: ${detectedTypes.join(", ") || "None"}`,
        `Common password: ${result.isCommonPassword ? "Yes" : "No"}`,
        `Repeated characters: ${result.hasRepeatedCharacters ? "Yes" : "No"}`,
        `Sequential pattern: ${result.hasSequentialPattern ? "Yes" : "No"}`
    ].join(" | ");

});