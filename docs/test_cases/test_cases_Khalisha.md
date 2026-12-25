## Test Case 11: Get Current Bot User - API Discord

## BE-06 – Valid Bot Token

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-06 |
| **Scenario** | Valid Bot Token |
| **Test Data** | Valid Discord Bot Token |
| **Expected** | Status 200 OK, bot information returned completely |
| **URL/API Routes** | `GET https://discord.com/api/v10/users/@me` |
| **Parameters/Params** | None |
| **Bearer Key/Token (Optional)** | Valid Bot Token (Redacted) |
| **PIC** | Khalisha |
| **Timestamp** | 9 December 2026 |
| **Response Output** | 200 OK – Bot information successfully retrieved |
| **Response Body** | {"id":"1580239138949562470","username":"System Testing Project","avatar":null,"discriminator":"0860","public_flags":0,"flags":0,"bot":true,"banner":null,"accent_color":null,"global_name":null,"avatar_decoration_data":null,"collectibles":null,"display_name_styles":null,"banner_color":null,"clan":null,"primary_guild":null,"mfa_enabled":false,"locale":"en-US","premium_type":0,"email":null,"verified":true,"bio":""} |
| **Log Console** | GET https://discord.com/api/v10/users/@me |
| **Test Result** | PASSED |


## Test Case 12: Invalid Bot Token 

### BE-07 – Invalid Bot Token

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-07 |
| **Scenario** | Invalid Bot Token |
| **Test Data** | Invalid token (`InvalidbottesTIng`) |
| **Expected** | Status 401 Unauthorized |
| **URL/API Routes** | `GET https://discord.com/api/v10/users/@me` |
| **Parameters/Params** | None |
| **Bearer Key/Token (Optional)** | Invalid Bot Token (Redacted) |
| **PIC** | Khalisha |
| **Timestamp** |9 December 2026 |
| **Response Output** | HTTP 401 Unauthorized |
| **Response Body** | `{"message": "401: Unauthorized", "code": 0}` |
| **Log Console** | GET https://discord.com/api/v10/users/@me. Execution time: 301.79 ms. |
| **Test Result** | PASSED |


### BE-08 – Missing Authorization

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-08 |
| **Scenario** | Missing Authorization |
| **Test Data** | No Authorization header provided |
| **Expected** | Status 401 Unauthorized |
| **URL/API Routes** | `GET https://discord.com/api/v10/users/@me` |
| **Parameters/Params** | None |
| **Bearer Key/Token (Optional)** | Not provided |
| **PIC** | Khalisha |
| **Timestamp** | 9 December 2026 |
| **Response Output** | HTTP 401 Unauthorized |
| **Response Body** | {"message": "401: Unauthorized", "code": 0} |
| **Log Console** | GET request sent without Authorization header. Response status: 401 Unauthorized. Execution time: 294.32 ms. |
| **Test Result** | PASSED |


### BE-09 – Malformed Authorization Header

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-09 |
| **Scenario** | Malformed Authorization Header |
| **Test Data** | Incorrect Authorization format (missing space between `Bot` and token) |
| **Expected** | Status 401 Unauthorized |
| **URL/API Routes** | `GET https://discord.com/api/v10/users/@me` |
| **Parameters/Params** | None |
| **Bearer Key/Token (Optional)** | Malformed Authorization Header (Redacted) |
| **PIC** | Khalisha |
| **Timestamp** | 14 December 2026 |
| **Response Output** | HTTP 401 Unauthorized |
| **Response Body** | `{"message": "401: Unauthorized", "code": 0}` |
| **Log Console** | GET request sent with malformed Authorization header (missing space after `Bot`). Response status: 401 Unauthorized. Execution time: 349.99 ms. |
| **Test Result** | PASSED |

### BE-10 – Invalid HTTP Method

| **Field** | **Details** |
|---|---|
| **Test Case** | BE-10 |
| **Scenario** | Invalid HTTP Method |
| **Test Data** | POST request |
| **Expected** | Status 405 Method Not Allowed |
| **URL/API Routes** | `POST https://discord.com/api/v10/users/@me` |
| **Parameters/Params** | None |
| **Bearer Key/Token (Optional)** | Valid Bot Token (Redacted) |
| **PIC** | Khalisha |
| **Timestamp** | 14 December 2026 |
| **Response Output** | HTTP 405 Method Not Allowed |
| **Response Body** | `{"message": "405: Method Not Allowed", "code": 0}` |
| **Log Console** | POST request sent to Discord API endpoint. Response status: 405 Method Not Allowed. Execution time: 467.24 ms. |
| **Test Result** | PASSED |

## Frontend Testing

### FE-06 – Create Message Thread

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

### FE-07 – Mark Message as Unread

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

### FE-08 – Add Reaction to Message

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

### FE-09 – Reply to Message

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

### FE-10 – Logout from Discord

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