# FRONT END TESTING

## Test Case 1: Register Account Successfully – FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-01 |
| Test Scenario | Verify successful account registration by following all Discord registration requirements |
| Application | Discord |
| Feature | User Registration |
| Test Type | Positive Testing |
| Preconditions | User does not have an existing Discord account and has access to a valid email address. |
| Test Steps | 1. Open the Discord registration page. 2. Enter a valid email address that has not been registered. 3. Enter a valid display name or username according to Discord requirements. 4. Enter a password that meets the password requirements. 5. Enter a valid date of birth that meets the minimum age requirement. 6. Complete the CAPTCHA verification if requested. 7. Accept the required terms and submit the registration form. 8. Complete email verification if required. |
| Expected Result | The system successfully accepts the registration information. The account is created, and the user is directed to the Discord application or the required verification process. |
| Actual Result | The registration process was completed successfully using valid information that followed all Discord registration requirements. The account was successfully created. |
| Status | PASS |
| Actual Result |  |
| Testing Date | [14 desember 2026] |

## Test Case 2: Login Account Successfully – FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-02 |
| Test Scenario | Verify successful user login using valid Discord account credentials |
| Application | Discord |
| Feature | User Login |
| Test Type | Positive Testing |
| Preconditions | User has an existing Discord account with a registered email address and valid password. |
| Test Steps | 1. Open the Discord login page. 2. Enter the registered email address. 3. Enter the correct password. 4. Complete CAPTCHA verification if requested. 5. Click the Login button. 6. Wait for the system to process the login request. |
| Expected Result | The system successfully authenticates the user's credentials and redirects the user to the Discord application homepage. The user's account and server list are displayed. |
| Actual Result | The user successfully logged in using valid account credentials and was redirected to the Discord application homepage. |
| Status | PASS |
| Actual Result |  |
| Testing Date | [14 desember 2026] |

## Test Case 3: Create First Discord Server Successfully – FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-03 |
| Test Scenario | Verify successful creation of the first Discord server by following the required steps |
| Application | Discord |
| Feature | Create Server |
| Test Type | Positive Testing |
| Preconditions | User has successfully logged in to an existing Discord account and has not created a server yet. |
| Test Steps | 1. Open the Discord application. 2. Click the Add a Server (+) button on the server sidebar. 3. Select the "Create My Own" option. 4. Choose the appropriate server type, such as "For me and my friends" or "For a club or community". 5. Enter a valid server name. 6. Upload a server icon if desired. 7. Click the "Create" button to complete the process. |
| Expected Result | The system successfully creates the first Discord server. The newly created server appears in the server sidebar, and the user is redirected to the new server. |
| Actual Result | The first Discord server was successfully created using the required information. The server appeared in the server sidebar, and the user was redirected to the newly created server. |
| Status | PASS |
| Actual Result |  |
| Testing Date | [14 desember 2026] |

## Test Case 4: Create Text Channel Successfully – FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-04 |
| Test Scenario | Verify successful creation of a new text channel in a Discord server by following the required steps |
| Application | Discord |
| Feature | Create Text Channel |
| Test Type | Positive Testing |
| Preconditions | User has successfully logged in to Discord, has created a server, and has permission to manage channels in that server. |
| Test Steps | 1. Open the Discord application. 2. Select the server where the text channel will be created. 3. Locate the Text Channels section in the server sidebar. 4. Click the (+) button next to the Text Channels section. 5. Select "Text" as the channel type. 6. Enter a valid channel name, such as "general-chat". 7. Configure the channel settings if necessary. 8. Click the "Create Channel" button to complete the process. |
| Expected Result | The system successfully creates the new text channel. The channel appears under the Text Channels section in the server sidebar, and the user can open and access the newly created channel. |
| Actual Result | The text channel was successfully created using the specified channel name. The newly created channel appeared under the Text Channels section in the server sidebar and could be accessed by the user. |
| Status | PASS |
| Actual Result |  |
| Testing Date | [14 desember 2026] |

## Test Case 5: Login Using an Unregistered Account – FRONT END Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-FE-05 |
| Test Scenario | Verify that users cannot log in to Discord using an email address that has not been registered |
| Application | Discord |
| Feature | User Login |
| Test Type | Negative Testing |
| Preconditions | User does not have an existing Discord account and has access to an email address that has never been registered on Discord. |
| Test Steps | 1. Open the Discord login page. 2. Enter an email address that has not been registered on Discord. 3. Enter a password. 4. Click the Login button. 5. Wait for the system to process the login request. 6. Observe the error message displayed by the system. |
| Expected Result | The system rejects the login attempt because the email address is not associated with an existing Discord account. An appropriate error message is displayed, and the user is not redirected to the Discord homepage. |
| Actual Result | The system rejected the login attempt using an unregistered email address. An error message was displayed, and the user remained on the login page. |
| Status | PASS |
| Actual Result |  |
| Testing Date | [14 desember 2026] |

# BACK END TESTING

## Test Case 1: Get Guild Channels - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-01 |
| Test Scenario | Verify successful retrieval of all channels within a Discord server |
| API Endpoint | [https://discord.com/api/v10/guilds/1580247157229883536/channels?Authorization=Bot MTU4MjA1MjEzMDQzMTE3MjY4MQ.GeoO3K.YM2oDxSWuqTWwUhDf6cQUJSf_3mymyNUmYUiZc] |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token and Guild ID are available. The bot has access to the Discord server. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to GET. 3. Enter the Discord API endpoint with a valid Guild ID. 4. Add the bot token in the Authorization header. 5. Send the request. |
| Expected Result | The API returns HTTP 200 OK and displays a JSON array containing the available channels within the specified Discord server. |
| Actual Result | HTTP 200 OK. The API successfully returned the list of 12 server channels, including text channels, voice channels, and channel categories. |
| Status | PASS |
| OUTPUT | [{"id":"1580247158941163550","type":4,"flags":0,"guild_id":"1580247157229883536","name":"Information","parent_id":null,"position":0,"permission_overwrites":[]},{"id":"1580247158941163551","type":0,"last_message_id":"1580256331225628796","flags":0,"guild_id":"1580247157229883536","name":"welcome-and-rules","parent_id":"1580247158941163550","rate_limit_per_user":0,"topic":null,"position":1,"permission_overwrites":[],"nsfw":false},{"id":"1580247158941163552","type":0,"last_message_id":null,"flags":0,"guild_id":"1580247157229883536","name":"notes-resources","parent_id":"1580247158941163550","rate_limit_per_user":0,"topic":null,"position":2,"permission_overwrites":[],"nsfw":false},{"id":"1580247158941163553","type":4,"flags":0,"guild_id":"1580247157229883536","name":"Text Channels","parent_id":null,"position":3,"permission_overwrites":[]},{"id":"1580247158941163554","type":0,"last_message_id":"1582060508624982189","flags":0,"guild_id":"1580247157229883536","name":"general","parent_id":"1580247158941163553","rate_limit_per_user":0,"topic":null,"position":4,"permission_overwrites":[],"nsfw":false},{"id":"1580247158941163555","type":0,"last_message_id":null,"flags":0,"guild_id":"1580247157229883536","name":"homework-help","parent_id":"1580247158941163553","rate_limit_per_user":0,"topic":null,"position":5,"permission_overwrites":[],"nsfw":false},{"id":"1580247158941163556","type":0,"last_message_id":null,"flags":0,"guild_id":"1580247157229883536","name":"session-planning","parent_id":"1580247158941163553","rate_limit_per_user":0,"topic":null,"position":6,"permission_overwrites":[],"nsfw":false},{"id":"1580247158941163557","type":0,"last_message_id":null,"flags":0,"guild_id":"1580247157229883536","name":"off-topic","parent_id":"1580247158941163553","rate_limit_per_user":0,"topic":null,"position":7,"permission_overwrites":[],"nsfw":false},{"id":"1580247158941163558","type":4,"flags":0,"guild_id":"1580247157229883536","name":"Voice Channels","parent_id":null,"position":8,"permission_overwrites":[]},{"id":"1580247158941163559","type":2,"last_message_id":null,"flags":0,"guild_id":"1580247157229883536","name":"Lounge","parent_id":"1580247158941163558","rate_limit_per_user":0,"bitrate":64000,"user_limit":0,"rtc_region":null,"position":9,"permission_overwrites":[],"nsfw":false,"application_id":null},{"id":"1580247159285223615","type":2,"last_message_id":null,"flags":0,"guild_id":"1580247157229883536","name":"Study Room 1","parent_id":"1580247158941163558","rate_limit_per_user":0,"bitrate":64000,"user_limit":0,"rtc_region":null,"position":10,"permission_overwrites":[],"nsfw":false,"application_id":null},{"id":"1580247159285223616","type":2,"last_message_id":null,"flags":0,"guild_id":"1580247157229883536","name":"Study Room 2","parent_id":"1580247158941163558","rate_limit_per_user":0,"bitrate":64000,"user_limit":0,"rtc_region":null,"position":11,"permission_overwrites":[],"nsfw":false,"application_id":null}]
| Testing Date | [14 desember 2026] |

## Test Case 2: Get Channel Information - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-03 |
| Test Scenario | Verify successful retrieval of channel information using a valid Channel ID |
| API Endpoint | [https://discord.com/api/v10/channels/1580247158941163554] |
| HTTP Method | GET |
| Preconditions | A valid Discord bot token and Channel ID are available. The bot has access to the specified channel. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to GET. 3. Enter the Discord API endpoint with a valid Channel ID. 4. Add the bot token in the Authorization header. 5. Send the request. |
| Expected Result | The API returns HTTP 200 OK and displays the channel information, including the channel ID, name, and type in JSON format. |
| Actual Result | The API successfully returned HTTP 200 OK and displayed the channel information in JSON format, including the channel ID, channel name (general), channel type (0), and other channel details. |
| Status | PASS |. |
| Status | PASS |
| Testing Result Link | [{"id":"1580247158941163554","type":0,"last_message_id":"1582060508624982189","flags":0,"guild_id":"1580247157229883536","name":"general","parent_id":"1580247158941163553","rate_limit_per_user":0,"topic":null,"position":4,"permission_overwrites":[],"nsfw":false}] |
| Testing Date | [15 Desember 2026] |

## Test Case 3: Create Message Successfully - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-04 |
| Test Scenario | Verify successful creation and sending of a message to a Discord channel |
| API Endpoint | [https://discord.com/api/v10/channels/1580247158941163554/messages] |
| HTTP Method | POST |
| Preconditions | A valid Discord bot token and Channel ID are available. The bot has permission to view the channel and send messages. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to POST. 3. Enter the Discord API endpoint with a valid Channel ID. 4. Add the bot token in the Authorization header. 5. Select Body, then Raw and JSON. 6. Enter a valid message content in JSON format. 7. Send the request. |
| Expected Result | The API returns HTTP 200 OK and displays the newly created message information, including the message ID, channel ID, and message content in JSON format. |
| Actual Result | The API successfully returned HTTP 200 OK and created a new message in the Discord channel. The response displayed the message ID, channel ID, message content, timestamp, and bot author information in JSON format. |
| Status | PASS |. |
| Status | PASS |
| Testing Result Link | [{"type":0,"content":"Hello! This is a backend API testing message.","mentions":[],"mention_roles":[],"attachments":[],"embeds":[],"timestamp":"2026-12-15T15:52:34.694000+00:00","edited_timestamp":null,"flags":0,"components":[],"id":"1582425145371263131","channel_id":"1580247158941163554","author":{"id":"1582052130431172681","username":"TestingFP","avatar":null,"discriminator":"2880","public_flags":0,"flags":0,"bot":true,"banner":null,"accent_color":null,"global_name":null,"collectibles":null,"display_name_styles":null,"banner_color":null,"clan":null,"primary_guild":null},"pinned":false,"mention_everyone":false,"tts":false}] |
| Testing Date | [15 Desember 2026] |

## Test Case 4: Update Message Successfully - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-05 |
| Test Scenario | Verify successful modification of an existing Discord message created by the bot |
| API Endpoint |[https://discord.com/api/v10/channels/1580247158941163554/messages/1582425145371263131] |
| HTTP Method | PATCH |
| Preconditions | A valid Discord bot token, Channel ID, and an existing Message ID created by the bot are available. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to PATCH. 3. Enter the Discord API endpoint with a valid Channel ID and Message ID. 4. Add the bot token in the Authorization header. 5. Select Body, then Raw and JSON. 6. Enter the updated message content. 7. Send the request. |
| Expected Result | The API returns HTTP 200 OK and displays the updated message information in JSON format. The message content is successfully modified. |
| Actual Result | The API successfully returned HTTP 200 OK and updated the existing Discord message. The response displayed the updated message content, message ID, channel ID, edited timestamp, and bot author information in JSON format. |
| Status | PASS |
| Testing Result Link | [{"type":0,"content":"This message has been successfully updated.","mentions":[],"mention_roles":[],"attachments":[],"embeds":[],"timestamp":"2026-12-15T15:52:34.694000+00:00","edited_timestamp":"2026-12-15T15:59:54.452312+00:00","flags":0,"components":[],"id":"1582425145371263131","channel_id":"1580247158941163554","author":{"id":"1582052130431172681","username":"TestingFP","avatar":null,"discriminator":null,"public_flags":0,"flags":0,"bot":true,"banner":null,"accent_color":null,"global_name":null,"collectibles":null,"display_name_styles":null,"banner_color":null,"clan":null,"primary_guild":null},"pinned":false,"mention_everyone":false,"tts":false}] |
| Testing Date | [15 Desember 2026] |

## Test Case 5: Delete Message Successfully - API Discord

| Attribute | Description |
|---|---|
| Test Case ID | TC-BE-06 |
| Test Scenario | Verify successful deletion of an existing Discord message created by the bot |
| API Endpoint | [https://discord.com/api/v10/channels/1580247158941163554/messages/1582425145371263131] |
| HTTP Method | DELETE |
| Preconditions | A valid Discord bot token, Channel ID, and an existing Message ID created by the bot are available. |
| Test Steps | 1. Open Postman. 2. Set the HTTP method to DELETE. 3. Enter the Discord API endpoint with a valid Channel ID and Message ID. 4. Add the bot token in the Authorization header. 5. Send the request. 6. Verify that the message is no longer available in the Discord channel. |
| Expected Result | The API returns HTTP 204 No Content, indicating that the message has been successfully deleted. |
| Actual Result | The API successfully returned HTTP 204 No Content, indicating that the Discord message was deleted successfully. No response body was returned. |
| Status | PASS |
| Testing Result Link | [204 No Content] |
| Testing Date | [15 Desember 2026] |
