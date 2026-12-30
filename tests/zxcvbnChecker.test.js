
import { describe, it, expect } from "vitest";

import { analyzePasswordZxcvbn }
    from "../js/zxcvbnChecker.js";


describe("zxcvbn password checker", () => {

    it("should return a valid score", () => {

        const result = analyzePasswordZxcvbn("password");

        expect(result.score).toBeGreaterThanOrEqual(0);

        expect(result.score).toBeLessThanOrEqual(4);

    });


    it("should return a strength label", () => {

        const result = analyzePasswordZxcvbn("password");

        expect(result.strength).toBe("Very weak");

    });


    it("should return an estimated number of guesses", () => {

        const result = analyzePasswordZxcvbn("password");

        expect(result.guesses).toBeGreaterThan(0);

    });


    it("should return feedback information", () => {

        const result = analyzePasswordZxcvbn("password");

        expect(result).toHaveProperty("warning");

        expect(result).toHaveProperty("suggestions");

    });


    it("should return crack time information", () => {

        const result = analyzePasswordZxcvbn("password");

        expect(result.crackTimes).toBeDefined();

    });


    it("should reject invalid input", () => {

        expect(() => analyzePasswordZxcvbn(12345))
            .toThrow(TypeError);

    });

});
