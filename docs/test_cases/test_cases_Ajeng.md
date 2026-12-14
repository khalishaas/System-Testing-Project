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

# BACK END TESTING


