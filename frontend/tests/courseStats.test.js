import test from "node:test";
import assert from "node:assert/strict";
import { getCourseStats, filterCourses } from "../src/utils/courseStats.js";

test('returns zero stats for an empty course list', () => {
    const result = getCourseStats([]);
    assert.strictEqual(result.overallProgress, 0);
    assert.strictEqual(result.completedCourses, 0);
})

test('returns correct avg progress and completed courses', () => {
    const result = getCourseStats([ { progress: 100 }, { progress: 50 }, { progress: 0 } ]);
    assert.strictEqual(result.overallProgress, 50);
    assert.strictEqual(result.completedCourses, 1);
})

test('filters courses correctly', () => {
    const courses = [
        { id: 1, title: "Course 1" },
        { id: 2, title: "Course 2" },
        { id: 3, title: "Course 3" }
    ];
    const result = filterCourses(courses, "2");
    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].id, 2);
});