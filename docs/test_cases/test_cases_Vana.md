# BACK END TESTING

## Test Case 16: Get Guild Roles - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-12 |
| Test Scenario | Verify successful retrieval of all roles within a Discord server |
| API Endpoint | `/api/v10/guilds/{guild_id}/roles` |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token and Guild ID are available. The bot has access to the specified Discord server. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to GET. 3. Enter the Discord API endpoint with a valid Guild ID. 4. Add the bot token in the Authorization header using the format `Bot {bot_token}`. 5. Send the request. 6. Check the response returned by the API. |
| Expected Result | The API returns HTTP 200 OK and displays a JSON array containing all available roles within the specified Discord server. The response includes role information such as role ID, name, color, and permissions. |
| Actual Result | The API successfully returned HTTP 200 OK. The response displayed a JSON array containing three Discord server roles: @everyone, TestingFPsmt3, and new role, including their respective role IDs, permissions, positions, and other role information. |
| Status | PASS |
| Testing Result Link | [{"id":"1582327982817550368","name":"@everyone","description":null,"permissions":"2248473465835073","position":0,"color":0,"colors":{"primary_color":0,"secondary_color":null,"tertiary_color":null},"hoist":false,"managed":false,"mentionable":false,"icon":null,"unicode_emoji":null,"flags":0},{"id":"1582328102183510030","name":"TestingFPsmt3","description":null,"permissions":"68608","position":1,"color":0,"colors":{"primary_color":0,"secondary_color":null,"tertiary_color":null},"hoist":false,"managed":true,"mentionable":false,"icon":null,"unicode_emoji":null,"tags":{"bot_id":"1582325465446621376"},"flags":0},{"id":"1582328834647400478","name":"new role","description":null,"permissions":"0","position":1,"color":0,"colors":{"primary_color":0,"secondary_color":null,"tertiary_color":null},"hoist":false,"managed":false,"mentionable":false,"icon":null,"unicode_emoji":null,"flags":0}] |
| Testing Date | [15 DESEMBER 2026] |

---

## Test Case 17: Get Guild Member Information - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-13 |
| Test Scenario | Verify successful retrieval of a specific member's information from a Discord server using a valid Guild ID and User ID |
| API Endpoint | `/api/v10/guilds/{guild_id}/members/{user_id}` |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token, Guild ID, and User ID are available. The specified user is a member of the Discord server, and the bot has access to the server. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to GET. 3. Enter the Discord API endpoint with a valid Guild ID and User ID. 4. Add the bot token in the Authorization header. 5. Send the request. 6. Check the response returned by the API. |
| Expected Result | The API returns HTTP 200 OK and displays the requested member information in JSON format, including the user's ID, username, nickname, and assigned roles when available. |
| Actual Result | The API successfully returned HTTP 200 OK. The response displayed the requested Discord member information, including the user ID, username, global display name, join date, assigned roles, and voice status. |
| Status | PASS |
| Testing Result Link | [{"avatar":null,"banner":null,"communication_disabled_until":null,"flags":0,"joined_at":"2026-12-15T09:26:29.436000+00:00","nick":null,"pending":false,"premium_since":null,"roles":[],"unusual_dm_activity_until":null,"collectibles":null,"display_name_styles":null,"member_gaming_leaderboard_data":null,"user":{"id":"872299156281122816","username":"ravana4","avatar":"f00cc56fb68838c0022f6d9a648933e2","discriminator":"0","public_flags":0,"flags":0,"banner":null,"accent_color":2362122,"global_name":"vanna","avatar_decoration_data":null,"collectibles":null,"display_name_styles":null,"banner_color":"#240b0a","clan":null,"primary_guild":null},"mute":false,"deaf":false}] |
| Testing Date | [15 DESEMBER 2026] |

---

## Test Case 18: Create Guild Role - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-14 |
| Test Scenario | Verify successful creation of a new role within a Discord server using the Discord API |
| API Endpoint | `/api/v10/guilds/{guild_id}/roles` |
| HTTP Method | POST |
| Preconditions | A valid Discord bot token and Guild ID are available. The bot has the MANAGE_ROLES permission and a sufficient role position in the server hierarchy. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to POST. 3. Enter the Discord API endpoint with a valid Guild ID. 4. Add the bot token in the Authorization header. 5. Select Body, then Raw and JSON. 6. Enter the role information in JSON format, including the role name and color. 7. Send the request. 8. Check the response returned by the API and save the newly created Role ID. |
| Expected Result | The API returns HTTP 200 OK and displays the newly created role information in JSON format. The response contains a unique Role ID and the specified role name. The new role is available within the Discord server. |
| Actual Result | The API successfully returned HTTP 200 OK. The response confirmed that the new role named Testing Member was successfully created in the Discord server, with Role ID 1582436368590708868, along with the specified color and permissions. |
| Status | PASS |
| Testing Result Link | [{"id":"1582436368590708868","name":"Testing Member","description":null,"permissions":"2248473465835073","position":1,"color":3447003,"colors":{"primary_color":3447003,"secondary_color":null,"tertiary_color":null},"hoist":false,"managed":false,"mentionable":false,"icon":null,"unicode_emoji":null,"flags":0}] |
| Testing Date | [15 DESEMBER 2026] |

**Request Body:**

```json
{
  "name": "Testing Member",
  "color": 3447003,
  "hoist": false
}
```

---

## Test Case 19: Modify Guild Role - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-15 |
| Test Scenario | Verify successful modification of an existing role within a Discord server using a valid Guild ID and Role ID |
| API Endpoint | `/api/v10/guilds/{guild_id}/roles/{role_id}` |
| HTTP Method | PATCH |
| Preconditions | A valid Discord bot token, Guild ID, and Role ID are available. The role already exists in the specified server. The bot has the MANAGE_ROLES permission and a sufficient role position in the server hierarchy. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to PATCH. 3. Enter the Discord API endpoint with a valid Guild ID and Role ID. 4. Add the bot token in the Authorization header. 5. Select Body, then Raw and JSON. 6. Enter the updated role information in JSON format. 7. Send the request. 8. Check the response returned by the API to verify the role modification. |
| Expected Result | The API returns HTTP 200 OK and displays the updated role information in JSON format. The role name is successfully changed according to the submitted request body. |
| Actual Result | The API successfully returned HTTP 200 OK. The response confirmed that the existing role was successfully modified, and its name was updated from `Testing Member` to `Updated Testing Member`. |
| Status | PASS |
| Testing Result Link | [{"id":"1582436368590708868","name":"Updated Testing Member","description":null,"permissions":"2248473465835073","position":2,"color":3447003,"colors":{"primary_color":3447003,"secondary_color":null,"tertiary_color":null},"hoist":false,"managed":false,"mentionable":false,"icon":null,"unicode_emoji":null,"flags":0}] |
| Testing Date | [15 DESEMBER 2026] |

**Request Body:**

```json
{
  "name": "Updated Testing Member"
}
```

---

## Test Case 20: Get Channel Pins - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-16 |
| Test Scenario | Verify successful retrieval of all pinned messages within a Discord channel |
| API Endpoint | `/api/v10/channels/{channel_id}/pins` |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token and Channel ID are available. The bot has access to the specified channel and permission to view its messages. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to GET. 3. Enter the Discord API endpoint with a valid Channel ID. 4. Add the bot token in the Authorization header. 5. Send the request. 6. Check the response returned by the API. |
| Expected Result | The API returns HTTP 200 OK and displays a JSON array containing the messages pinned in the specified Discord channel. Each message includes relevant information such as message ID, channel ID, content, and author information. If no messages are pinned, the API returns an empty JSON array. |
| Actual Result | The API successfully returned HTTP 200 OK. The response displayed the pinned message from the specified Discord channel, including its message ID, channel ID, author information, timestamp, and pinned status (`true`). |
| Status | PASS |
| Testing Result Link | [[{"type":0,"content":"","mentions":[],"mention_roles":[],"attachments":[],"embeds":[],"timestamp":"2026-12-15T15:39:28.847000+00:00","edited_timestamp":null,"flags":0,"components":[],"id":"1582421849290178704","channel_id":"1582327983874506855","author":{"id":"872299156281122816","username":"ravana4","avatar":"f00cc56fb68838c0022f6d9a648933e2","discriminator":"0","public_flags":0,"flags":0,"banner":null,"accent_color":null,"global_name":"vanna","avatar_decoration_data":null,"collectibles":null,"display_name_styles":null,"banner_color":null,"clan":null,"primary_guild":null},"pinned":true,"mention_everyone":false,"tts":false}]] |
| Testing Date | [15 DESEMBER 2026] |

---

# FRONT END TESTING

## Test Case 16: Search Messages Successfully - FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-12 |
| Test Scenario | Verify successful searching of messages within a Discord server using the search feature |
| Application | Discord |
| Feature | Message Search |
| Test Type | Positive Testing |
| Preconditions | User has successfully logged in to an existing Discord account and has access to a Discord server containing messages that can be searched. |
| Test Steps | 1. Open the Discord application. 2. Select the server where messages will be searched. 3. Locate the search bar at the top of the application. 4. Enter a valid keyword or phrase that exists in the server messages. 5. Press Enter to perform the search. 6. Wait for the search results to appear. 7. Review the displayed search results. |
| Expected Result | The system successfully processes the search request and displays messages containing the entered keyword or phrase. The search results include relevant message information, such as message content, sender, channel, and date. |
| Actual Result | The message search process was completed successfully. The system displayed the relevant messages matching the entered keyword or phrase, including the corresponding message information. |
| Status | PASS |
| Testing Result Link | [Insert Testing Result Link] |
| Testing Date | [15 DESEMBER 2026] |

---

## Test Case 17: Mute Server Successfully - FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-13 |
| Test Scenario | Verify successful muting of a Discord server to prevent server notifications from appearing |
| Application | Discord |
| Feature | Mute Server |
| Test Type | Positive Testing |
| Preconditions | User has successfully logged in to Discord and is a member of the server that will be muted. |
| Test Steps | 1. Open the Discord application. 2. Select the server that will be muted. 3. Right-click the server icon or open the server options menu. 4. Select the Notification Settings or Mute Server option. 5. Choose the desired mute duration if prompted. 6. Confirm the mute settings. 7. Check the server notification settings to verify that the server has been muted. |
| Expected Result | The system successfully applies the mute settings to the selected server. The server is marked as muted, and notifications from that server are suppressed according to the selected mute duration. |
| Actual Result | The server was successfully muted through the Discord application. The mute settings were applied, and the server notification status was updated according to the selected mute duration. |
| Status | PASS |
| Testing Result Link | [Insert Testing Result Link] |
| Testing Date | [15 DESEMBER 2026] |

---

## Test Case 18: Upload Image Successfully - FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-14 |
| Test Scenario | Verify successful uploading and sending of an image file in a Discord text channel |
| Application | Discord |
| Feature | Image Upload |
| Test Type | Positive Testing |
| Preconditions | User has successfully logged in to Discord, has access to a text channel, and has a valid image file available on their device. The user has permission to send messages and attach files in the selected channel. |
| Test Steps | 1. Open the Discord application. 2. Select a server and open an accessible text channel. 3. Click the plus (+) button or attachment icon beside the message input field. 4. Select the image file from the device. 5. Wait for the image preview to appear. 6. Click the Send button to upload the image. 7. Wait for the upload process to finish. 8. Verify that the image appears in the channel. |
| Expected Result | The system successfully uploads and sends the selected image. The image is displayed in the Discord channel and can be viewed by users who have permission to access the channel. |
| Actual Result | The image upload process was completed successfully. The selected image was uploaded and sent to the Discord text channel, where it appeared and could be viewed by the user. |
| Status | PASS |
| Testing Result Link | [Insert Testing Result Link] |
| Testing Date | [15 DESEMBER 2026] |

---

## Test Case 19: Pin Message Successfully - FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-15 |
| Test Scenario | Verify successful pinning of a message in a Discord text channel |
| Application | Discord |
| Feature | Pin Message |
| Test Type | Positive Testing |
| Preconditions | User has successfully logged in to Discord and has access to a text channel. The user has permission to manage messages or pin messages in the selected channel. |
| Test Steps | 1. Open the Discord application. 2. Select a server and open a text channel. 3. Locate an existing message that will be pinned. 4. Hover over the selected message. 5. Click the More Options icon (three dots). 6. Select the Pin Message option. 7. Confirm the action if a confirmation dialog appears. 8. Open the Pinned Messages section to verify that the selected message has been pinned. |
| Expected Result | The system successfully pins the selected message. The message appears in the Pinned Messages section of the channel and can be accessed by users with permission to view the channel. |
| Actual Result | The selected message was successfully pinned in the Discord text channel. The message appeared in the Pinned Messages section and could be accessed by the user. |
| Status | PASS |
| Testing Result Link | [Insert Testing Result Link] |
| Testing Date | [15 DESEMBER 2026] |

---

## Test Case 20: Join Voice Channel Successfully - FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-16 |
| Test Scenario | Verify successful joining of an available voice channel within a Discord server |
| Application | Discord |
| Feature | Join Voice Channel |
| Test Type | Positive Testing |
| Preconditions | User has successfully logged in to Discord and is a member of a server containing an available voice channel. The user has permission to connect to the selected voice channel and has a working internet connection. |
| Test Steps | 1. Open the Discord application. 2. Select the server containing the voice channel. 3. Locate the Voice Channels section in the server sidebar. 4. Select an available voice channel. 5. Click the voice channel to initiate the connection. 6. Wait for Discord to establish the voice connection. 7. Verify that the user is connected to the selected voice channel. |
| Expected Result | The system successfully connects the user to the selected voice channel. The voice connection status is displayed, and the user appears in the member list of the voice channel. |
| Actual Result | The user successfully joined the selected Discord voice channel. The voice connection was established, and the user's connected status was displayed in the voice channel. |
| Status | PASS |
| Testing Result Link | [Insert Testing Result Link] |
| Testing Date | [15 DESEMBER 2026] |
