// file test sebelum test scenario diganti 

const assert = require("node:assert/strict");

const API_URL = "https://discord.com/api/v10/users/@me";

const token = process.env.DISCORD_BOT_TOKEN;

const testCases = [
    {
        name: "BE-01: Valid Bot Token",
        authorization: () => `Bot ${token}`,
        expectedStatus: 200
    },
    {
        name: "BE-02: Invalid Bot Token",
        authorization: () => "Bot invalid123",
        expectedStatus: 401
    },
    {
        name: "BE-03: Missing Authorization",
        authorization: () => null,
        expectedStatus: 401
    },
    {
        name: "BE-04: Malformed Authorization",
        authorization: () => "InvalidFormat",
        expectedStatus: 401
    },
    {
        name: "BE-05: Invalid HTTP Method",
        method: "POST",
        authorization: () => `Bot ${token}`,
        expectedStatus: 405
    }
];

async function runTests() {
    if (!token) {
        console.error("ERROR: Discord bot token is missing.");
        process.exitCode = 1;
        return;
    }

    let passed = 0;
    let failed = 0;

    console.log("DISCORD API HOMEMADE TESTING");

    for (const testCase of testCases) {
        try {
            const headers = {};

            const auth = testCase.authorization();

            if (auth) {
                headers.Authorization = auth;
            }

            const response = await fetch(API_URL, {
                method: testCase.method || "GET",
                headers
            });

            console.log(`\n${testCase.name}`);
            console.log("Expected:", testCase.expectedStatus);
            console.log("Actual:", response.status);

            assert.equal(response.status, testCase.expectedStatus);

            if (response.status === 200) {
                const data = await response.json();

                assert.ok(data.id);
                assert.equal(data.bot, true);
            }

            console.log("RESULT: PASS");
            passed++;

        } catch (error) {
            console.log("RESULT: FAIL");
            console.log("Reason:", error.message);
            failed++;
        }
    }

    console.log("\nTEST SUMMARY");
    console.log("Passed:", passed);
    console.log("Failed:", failed);
    console.log("Total:", passed + failed);
}

runTests();
