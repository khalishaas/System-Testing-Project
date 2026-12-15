

# FRONT END TESTING Discord


## TC-FE-11 — Edit Profile

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-11 |
| Test Scenario | Verify that users can edit and update their profile information. |
| Preconditions | The user has successfully logged in and can access the profile page. |
| Test Steps | 1. Open the application. 2. Navigate to the Profile page. 3. Click the Edit Profile button. 4. Update the available profile information. 5. Click the Save or Update button. 6. Observe the updated profile. |
| Expected Result | The application successfully saves the updated profile information and displays the latest profile data. |
| Actual Result | [Fill in based on testing results] |
| Status | [PASS / FAIL] |
| Dataset | Updated profile information. |
| Output | [Insert screenshot of updated profile] |
| Status Date | 7 December 2026 |

---

## TC-FE-12 — View Server Information

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-12 |
| Test Scenario | Verify that users can view Discord server information. |
| Preconditions | The user has access to a Discord server. |
| Test Steps | 1. Open the application. 2. Navigate to the server list. 3. Select the server named "mabar guys". 4. Observe the displayed server information. |
| Expected Result | The application displays the selected server information correctly. |
| Actual Result | [Fill in based on testing results] |
| Status | [PASS / FAIL] |
| Dataset | Server name: mabar guys. |
| Output | [Insert screenshot of server information] |
| Status Date | 7 December 2026 |

---

## TC-FE-13 — View Channel Information

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-13 |
| Test Scenario | Verify that users can view information about a Discord text channel. |
| Preconditions | The user has access to a Discord server containing at least one text channel. |
| Test Steps | 1. Open the application. 2. Select a Discord server. 3. Select an available text channel. 4. Observe the channel information displayed on the page. |
| Expected Result | The application displays the selected channel and its information correctly. |
| Actual Result | [Fill in based on testing results] |
| Status | [PASS / FAIL] |
| Dataset | An existing text channel in the Discord server. |
| Output | [Insert screenshot of channel information] |
| Status Date | 7 December 2026 |

---

## TC-FE-14 — Send Message

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-14 |
| Test Scenario | Verify that users can send a message in a Discord text channel. |
| Preconditions | The user has access to a Discord server and permission to send messages in the selected text channel. |
| Test Steps | 1. Open the application. 2. Select a Discord server. 3. Open a text channel. 4. Enter a message in the message input field. 5. Click the Send button. 6. Observe the message displayed in the channel. |
| Expected Result | The message is successfully sent and displayed in the selected text channel. |
| Actual Result | [Fill in based on testing results] |
| Status | [PASS / FAIL] |
| Dataset | Message content: "Hello, Discord!" |
| Output | [Insert screenshot of the sent message] |
| Status Date | 7 December 2026 |

---

## TC-FE-15 — Edit Message

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-15 |
| Test Scenario | Verify that users can edit a previously sent message. |
| Preconditions | The user has sent a message in a Discord text channel and has permission to edit it. |
| Test Steps | 1. Open the application. 2. Navigate to the text channel containing the message. 3. Select the previously sent message. 4. Click the Edit Message option. 5. Modify the message content. 6. Save the changes. 7. Observe the updated message. |
| Expected Result | The application successfully updates the message and displays the edited content in the text channel. |
| Actual Result | [Fill in based on testing results] |
| Status | [PASS / FAIL] |
| Dataset | Original message: "Hello, Discord!" Updated message: "Hello, everyone!" |
| Output | [Insert screenshot of the edited message] |
| Status Date | 7 December 2026 |




# BACKEND API TESTING Discord

## TC-BE-11 — Get Current Bot User

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-11 |
| Test Scenario | Verify successful retrieval of the current Discord bot user information. |
| API Endpoint | `https://discord.com/api/v10/users/@me` |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token is available and configured in Postman. |
| Test Steps | 1. Open Postman. 2. Set HTTP method to GET. 3. Enter the Discord API endpoint. 4. Configure Authorization using a valid bot token. 5. Click Send. |
| Expected Result | The API returns HTTP 200 OK and displays the current bot user information in JSON format. |
| Actual Result | HTTP 200 OK. The API successfully returned the Discord bot user information. |
| Status | PASS |
| Dataset | Valid bot token. |
| Output | `{"id":"1582360666310844569","username":"API Testing Naja","avatar":null,"discriminator":"7555","public_flags":0,"flags":0,"bot":true,"banner":null,"accent_color":null,"global_name":null,"avatar_decoration_data":null,"collectibles":null,"display_name_styles":null,"banner_color":null,"clan":null,"primary_guild":null,"mfa_enabled":false,"locale":"en-US","premium_type":0,"email":null,"verified":true,"bio":""}` |
| Status Date | 15 December 2026 |

---

## TC-BE-12 — Get Guild Information

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-12 |
| Test Scenario | Verify successful retrieval of information about a specific Discord server (Guild). |
| API Endpoint | `https://discord.com/api/v10/guilds/{guild.id}` |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token and Guild ID are available. The bot has joined the specified server. |
| Test Steps | 1. Open Postman. 2. Set HTTP method to GET. 3. Enter the endpoint with a valid Guild ID. 4. Configure Authorization using a valid bot token. 5. Click Send. |
| Expected Result | The API returns HTTP 200 OK and displays the Discord server information in JSON format. |
| Actual Result | HTTP 200 OK. The API successfully returned the information of the Discord server named "mabar guys". |
| Status | PASS |
| Dataset | Valid bot token; Guild ID: `977184507532836925`. |
| Output | `{"id":"977184507532836925","name":"mabar guys","icon":null,"description":null,"home_header":null,"splash":null,"discovery_splash":null,"features":[],"banner":null,"owner_id":"492230973241688064","application_id":null,"region":"russia","afk_channel_id":null,"afk_timeout":300,"system_channel_id":"977184508182937631","system_channel_flags":0,"widget_enabled":false,"widget_channel_id":null,"verification_level":0,"verification_role_id":null,"roles":[{"id":"977184507532836925","name":"@everyone","description":null,"permissions":"2248473465835073","position":0,"color":0,"colors":{"primary_color":0,"secondary_color":null,"tertiary_color":null},"hoist":false,"managed":false,"mentionable":false,"icon":null,"unicode_emoji":null,"flags":0},{"id":"1582395467738648661","name":"API Testing Naja","description":null,"permissions":"68608","position":1,"color":0,"colors":{"primary_color":0,"secondary_color":null,"tertiary_color":null},"hoist":false,"managed":true,"mentionable":false,"icon":null,"unicode_emoji":null,"tags":{"bot_id":"1582360666310844569"},"flags":0}],"default_message_notifications":0,"mfa_level":0,"explicit_content_filter":0,"max_presences":null,"max_members":25000000,"max_stage_video_channel_users":50,"max_video_channel_users":25,"vanity_url_code":null,"premium_tier":0,"premium_subscription_count":0,"preferred_locale":"en-US","rules_channel_id":null,"safety_alerts_channel_id":null,"public_updates_channel_id":null,"hub_type":null,"premium_progress_bar_enabled":false,"premium_progress_bar_enabled_user_updated_at":null,"latest_onboarding_question_id":null,"nsfw":false,"nsfw_level":0,"owner_configured_content_level":0,"emojis":[],"stickers":[],"incidents_data":null,"inventory_settings":null,"official_message_color":null,"theme":null,"linked_game_organization":null,"embed_enabled":false,"embed_channel_id":null}` |
| Status Date | 15 December 2026 |

---

## TC-BE-13 — Get Guild (Invalid)

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-13 |
| Test Scenario | Verify that the API rejects a request when an invalid or nonexistent Guild ID is provided. |
| API Endpoint | `https://discord.com/api/v10/guilds/{guild.id}` |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token is available in Postman. |
| Test Steps | 1. Open Postman. 2. Set HTTP method to GET. 3. Enter the Guild endpoint using an invalid Guild ID. 4. Configure Authorization with a valid bot token. 5. Click Send. |
| Expected Result | The API returns HTTP 404 Not Found because the requested Guild cannot be found. |
| Actual Result | HTTP 404 Not Found. The API returned an error message indicating that the Guild was not found. |
| Status | PASS |
| Dataset | Valid bot token; invalid Guild ID: `999999999999999999`. |
| Output | `{"message":"Unknown Guild","code":10004}` |
| Status Date | 15 December 2026 |

---

## TC-BE-14 — Delete Message (Invalid)

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-14 |
| Test Scenario | Verify that the API rejects a request to delete a nonexistent Discord message. |
| API Endpoint | `https://discord.com/api/v10/channels/{channel.id}/messages/{message.id}` |
| HTTP Method | DELETE |
| Preconditions | A valid Discord bot token and valid Channel ID are available. |
| Test Steps | 1. Open Postman. 2. Set HTTP method to DELETE. 3. Enter the message deletion endpoint using a valid Channel ID and an invalid Message ID. 4. Configure Authorization with a valid bot token. 5. Click Send. |
| Expected Result | The API returns HTTP 404 Not Found because the specified message cannot be found. |
| Actual Result | HTTP 404 Not Found. The API returned an error message indicating that the message was not found. |
| Status | PASS |
| Dataset | Valid bot token; valid Channel ID; invalid Message ID: `999999999999999999`. |
| Output | `{"message":"Unknown Message","code":10008}` |
| Status Date | 15 December 2026 |

---

## TC-BE-15 — Get Current Bot User (Invalid)

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-15 |
| Test Scenario | Verify that the API rejects a request when an invalid Discord bot token is provided. |
| API Endpoint | `https://discord.com/api/v10/users/@me` |
| HTTP Method | GET |
| Preconditions | Postman is configured to send an Authorization header containing an invalid bot token. |
| Test Steps | 1. Open Postman. 2. Set HTTP method to GET. 3. Enter the endpoint `/users/@me`. 4. Set Authorization to API Key. 5. Enter `Authorization` as Key and `Bot invalid_token_12345` as Value. 6. Click Send. |
| Expected Result | The API returns HTTP 401 Unauthorized because the bot token is invalid. |
| Actual Result | HTTP 401 Unauthorized. The API rejected the request because the provided bot token was invalid. |
| Status | PASS |
| Dataset | Invalid bot token: `invalid_token_12345`. |
| Output | `{"message":"401: Unauthorized","code":0}` |
| Status Date | 15 December 2026 |
