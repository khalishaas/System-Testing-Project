## Test Case 11: Get Current Bot User - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-06 |
| Test Scenario | Verify current bot user information |
| API Endpoint | `/api/v10/users/@me` |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token is available |
| Test Steps | 1. Open Postmann. 2. Set the HTTP method to GET. 3. Enter the Discord API endpoint. 4. Add the bot token in the Authorization header. 5. Send the request. |
| Expected Result | The API returns HTTP 200 OK and the bot user information in JSON format. |
| Actual Result | The API returned the bot ID, username, and bot status in the response. |
| Status | PASS |

## Test Case 12: Invalid Bot Token 

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-07 |
| Test Scenario | Verify API authentication with an invalid bot token |
| API Endpoint | `/api/v10/users/@me` |
| HTTP Method | GET |
| Preconditions | An invalid bot token is used |
| Test Steps | 1. Open Postmann. 2. Enter the Discord API endpoint. 3. Use invalid bot token in the Authorization header. 4. Send the request. |
| Expected Result | The API returns HTTP 401 Unauthorized. |
| Actual Result | The API returned HTTP 401 Unauthorized. |
| Status | PASS |
