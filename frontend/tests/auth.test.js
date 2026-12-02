import test from "node:test";
import assert from "node:assert/strict";
import { logout } from "../src/api/authApi.js";

test('removes access token from localStorage on logout', () => {
    let token = 'test-token';
    globalThis.localStorage = {};

    localStorage.removeItem = function (key) {
        if (key === 'accessToken') { token = null; }
    }

    logout();

    assert.strictEqual(token, null);
})

