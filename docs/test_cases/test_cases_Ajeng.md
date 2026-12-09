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
