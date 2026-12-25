## Backend Testing

### Test Case 11: Create Webhook

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-06 |
| **Scenario** | Create Webhook |
| **Test Data** | Valid Discord Bot Token, Channel ID, and Webhook Name (`testing-be06`) |
| **HTTP Method** | POST |
| **API Endpoint** | `/api/v10/channels/{channel_id}/webhooks` |
| **Preconditions** | A valid Discord bot token and Channel ID are available. The bot has Manage Webhooks permission in the specified Discord channel. |
| **Test Steps** | 1. Open Postman. 2. Set the HTTP method to POST. 3. Enter the Discord API endpoint with a valid Channel ID. 4. Add the bot token in the Authorization header using the format `Bot {bot_token}`. 5. Select Body → raw → JSON. 6. Enter `{"name":"testing-be06"}` as the request body. 7. Send the request. 8. Check the API response. |
| **Expected Result** | The API returns HTTP 200 OK and displays a JSON object containing the newly created webhook information, including webhook ID, name, channel ID, guild ID, and associated user information. |
| **Actual Result** | The API successfully returned HTTP 200 OK. The response displayed a newly created webhook named `testing-be06`, with Webhook ID `1586034016811876493`, Channel ID `1585495788375773297`, and Guild ID `1585495787708874784`, along with associated user information. |
| **Status** | PASS |
| **Testing Result Link** | Attach the Postman screenshot and sanitized JSON response. |
| **Testing Date** | 18 DECEMBER 2026 |


### Test Case 12: Get Channel Webhooks

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-07 |
| **Scenario** | Get Channel Webhooks |
| **Test Data** | Valid Discord Bot Token and Channel ID |
| **HTTP Method** | GET |
| **API Endpoint** | `/api/v10/channels/{channel_id}/webhooks` |
| **Preconditions** | A valid Discord bot token and Channel ID are available. The bot has Manage Webhooks permission in the specified Discord channel. |
| **Test Steps** | 1. Open Postman. 2. Set the HTTP method to GET. 3. Enter the Discord API endpoint with a valid Channel ID. 4. Add the bot token in the Authorization header using the format `Bot {bot_token}`. 5. Set the request body to none. 6. Send the request. 7. Check the API response. |
| **Expected Result** | The API returns HTTP 200 OK and displays a JSON array containing the webhooks available in the specified channel, including their IDs, names, channel IDs, and associated user information. |
| **Actual Result** | The API successfully returned HTTP 200 OK and retrieved the webhook information from the specified Discord channel. The response displayed the available webhook data. |
| **Status** | PASS |
| **Testing Result Link** | Attach the Postman screenshot and actual JSON response. |
| **Testing Date** | 18 DECEMBER 2026 |


#### Test Case 13: Modify Webhook

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-08 |
| **Scenario** | Modify Webhook |
| **Test Data** | Valid Discord Bot Token, Webhook ID, and Updated Webhook Name (`testing-be08`) |
| **HTTP Method** | PATCH |
| **API Endpoint** | `/api/v10/webhooks/{webhook_id}` |
| **Preconditions** | A valid Discord bot token and Webhook ID are available. The bot has the required permission to modify the specified webhook. |
| **Test Steps** | 1. Open Postman. 2. Set the HTTP method to PATCH. 3. Enter the Discord API endpoint with a valid Webhook ID. 4. Add the bot token in the Authorization header using the format `Bot {bot_token}`. 5. Select Body → raw → JSON. 6. Enter the updated webhook name `testing-be08` in the request body. 7. Send the request. 8. Check the API response. |
| **Expected Result** | The API returns HTTP 200 OK and displays the updated webhook object with the new webhook name. |
| **Actual Result** | The API successfully modified the existing webhook. The response displayed the updated webhook information with the new name `testing-be08`. |
| **Status** | PASS |
| **Testing Result Link** | Attach the Postman screenshot and actual sanitized JSON response. |
| **Testing Date** | 18 DECEMBER 2026 |


### Test Case 14: Execute Webhook

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-09 |
| **Scenario** | Execute Webhook |
| **Test Data** | Valid Webhook ID, Webhook Token, and Message Content |
| **HTTP Method** | POST |
| **API Endpoint** | `/api/v10/webhooks/{webhook_id}/{webhook_token}?wait=true` |
| **Preconditions** | A valid Webhook ID and Webhook Token are available. The webhook belongs to an existing Discord channel. |
| **Test Steps** | 1. Open Postman. 2. Set the HTTP method to POST. 3. Enter the webhook execution endpoint with a valid Webhook ID and Webhook Token. 4. Add the `wait=true` query parameter. 5. Select Body → raw → JSON. 6. Enter the message content in the request body. 7. Send the request. 8. Check the API response. |
| **Expected Result** | The API returns HTTP 200 OK and displays a JSON message object containing the message ID, channel ID, author information, and message content. |
| **Actual Result** | The API successfully executed the webhook and returned a message object. The response included Message ID `1586037085800898661`, Channel ID `1585495788375773297`, and author information identifying the webhook used to send the message. |
| **Status** | PASS |
| **Testing Result Link** | Attach the Postman screenshot and actual sanitized JSON response. |
| **Testing Date** | 18 DECEMBER 2026 |


### Test Case 15: Get Webhook Message

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-10 |
| **Scenario** | Get Webhook Message |
| **Test Data** | Valid Webhook ID, Webhook Token, and Message ID |
| **HTTP Method** | GET |
| **API Endpoint** | `/api/v10/webhooks/{webhook_id}/{webhook_token}/messages/{message_id}` |
| **Preconditions** | A valid Webhook ID, Webhook Token, and Message ID are available. The message was previously sent through the specified webhook. |
| **Test Steps** | 1. Open Postman. 2. Set the HTTP method to GET. 3. Enter the webhook message endpoint with a valid Webhook ID, Webhook Token, and Message ID. 4. Send the request. 5. Check the API response. |
| **Expected Result** | The API returns HTTP 200 OK and displays a JSON object containing the requested message information, including message ID, channel ID, author information, and message content. |
| **Actual Result** | The API successfully retrieved the message previously sent through the webhook. The response displayed the message information associated with the specified Message ID. |
| **Status** | PASS |
| **Testing Result Link** | Attach the Postman screenshot and actual sanitized JSON response. |
| **Testing Date** | 18 DECEMBER 2026 |

## Frontend Testing

### Test Case 16: Create Message Thread

| **Field** | **Details** |
|---|---|
| **Test Case** | FE-06 |
| **Scenario** | Create Message Thread |
| **Test Objective** | To verify that users can create a thread from an existing Discord message. |
| **Precondition** | The user is logged in to Discord and has access to the target channel. |
| **Test Data** | An existing Discord message in the target channel. |
| **Test Steps** | 1. Open the target Discord channel. 2. Locate an existing message. 3. Hover over the message. 4. Click the More option. 5. Select the Create Thread option. 6. Enter the thread name and create the thread. |
| **Expected Result** | A new thread is successfully created and displayed in Discord. |
| **Actual Result** | The Playwright test successfully created a message thread. |
| **PIC** | Khalisha |
| **Test Result** | PASSED |
| **Testing Date** | 24 DECEMBER 2026 |

### Test Case 17: Mark Message as Unread

| **Field** | **Details** |
|---|---|
| **Test Case** | FE-07 |
| **Scenario** | Mark Message as Unread |
| **Test Objective** | To verify that users can mark a selected Discord message as unread through the message context menu. |
| **Precondition** | The user is logged in to Discord and has access to the target channel. |
| **Test Data** | Existing message: `Testing Khalisha` |
| **Test Steps** | 1. Open the target Discord channel. 2. Locate the message `Testing Khalisha`. 3. Hover over the message. 4. Click the More option. 5. Select `Mark Unread`. |
| **Expected Result** | The selected message is marked as unread, and Discord displays the corresponding unread indicator. |
| **Actual Result** | The Playwright test successfully selected the `Mark Unread` option. |
| **PIC** | Khalisha |
| **Test Result** | PASSED |
| **Testing Date** | 24 DECEMBER 2026 |

### Test Case 18: Add Reaction to Message

| **Field** | **Details** |
|---|---|
| **Test Case** | FE-08 |
| **Scenario** | Add Reaction to Message |
| **Test Objective** | To verify that users can add an emoji reaction to an existing Discord message. |
| **Precondition** | The user is logged in to Discord and has access to the target channel. |
| **Test Data** | An existing Discord message and an emoji reaction. |
| **Test Steps** | 1. Open the target Discord channel. 2. Locate the target message. 3. Hover over the message. 4. Click the Add Reaction option. 5. Select an emoji from the emoji picker. |
| **Expected Result** | The selected emoji reaction is successfully added to the message and displayed below it. |
| **Actual Result** | The Playwright test successfully added an emoji reaction to the message. |
| **PIC** | Khalisha |
| **Test Result** | PASSED |
| **Testing Date** | 24 DECEMBER 2026 |

### Test Case 19: Reply to Message

| **Field** | **Details** |
|---|---|
| **Test Case** | FE-09 |
| **Scenario** | Reply to Message |
| **Test Objective** | To verify that users can reply to an existing message in a Discord channel. |
| **Precondition** | The user is logged in to Discord and has access to the target channel. |
| **Test Data** | An existing Discord message and a reply message. |
| **Test Steps** | 1. Open the target Discord channel. 2. Locate the message to reply to. 3. Hover over the message. 4. Click the Reply option. 5. Enter the reply text. 6. Send the reply. |
| **Expected Result** | The reply is successfully sent and displayed as a response to the selected message. |
| **Actual Result** | The Playwright test successfully sent a reply to the selected message. |
| **PIC** | Khalisha |
| **Test Result** | PASSED |
| **Testing Date** | 24 DECEMBER 2026 |

### Test Case 20: Logout from Discord

| **Field** | **Details** |
|---|---|
| **Test Case** | FE-10 |
| **Scenario** | Logout from Discord |
| **Test Objective** | To verify that users can log out of their Discord account through the user settings menu. |
| **Precondition** | The user is logged in to Discord. |
| **Test Data** | An active Discord user session. |
| **Test Steps** | 1. Open Discord. 2. Access User Settings. 3. Locate the Log Out option. 4. Click Log Out. 5. Confirm the logout action if prompted. |
| **Expected Result** | The user is successfully logged out and redirected to the Discord login page. |
| **Actual Result** | The Playwright test successfully logged out of the Discord account. |
| **PIC** | Khalisha |
| **Test Result** | PASSED |
| **Testing Date** | 24 DECEMBER 2026 |
