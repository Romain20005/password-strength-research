
import { describe, it, expect } from "vitest";

import { analyzePasswordRules }
    from "../js/ruleChecker.js";


describe("Rule-based password checker", () => {

    it("should correctly calculate password length", () => {

        const result = analyzePasswordRules("Abc123!");

        expect(result.length).toBe(7);

    });


    it("should detect common passwords", () => {

        const result = analyzePasswordRules("password");

        expect(result.isCommonPassword).toBe(true);

    });


    it("should detect repeated characters", () => {

        const result = analyzePasswordRules("aaa123!xyz");

        expect(result.hasRepeatedCharacters).toBe(true);

    });


    it("should detect sequential patterns", () => {

        const result = analyzePasswordRules("Abcd!987");

        expect(result.hasSequentialPattern).toBe(true);

    });


    it("should count character types correctly", () => {

        const result = analyzePasswordRules("Abc123!");

        expect(result.characterTypeCount).toBe(4);

    });


    it("should reject invalid input", () => {

        expect(() => analyzePasswordRules(12345))
            .toThrow(TypeError);

    });

});
