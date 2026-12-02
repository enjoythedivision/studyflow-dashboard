import test from "node:test";
import assert from "node:assert/strict";
import { getCourseStats } from "../src/utils/courseStats.js";

test('returns zero stats for an empty course list', () => {
    const result = getCourseStats([]);
    assert.strictEqual(result.overallProgress, 0);
    assert.strictEqual(result.completedCourses, 0);
})