## Test Case 11: Get Current Bot User - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-011 |
| Test Scenario | Verify current bot user information |
| API Endpoint | `/api/v10/users/@me` |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token is available |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to GET. 3. Enter the Discord API endpoint. 4. Add the bot token in the Authorization header. 5. Send the request. |
| Expected Result | The API returns HTTP 200 OK and the bot user information in JSON format. |
| Actual Result | The API returned the bot ID, username, and bot status in the response. |
| Status | PASS |
