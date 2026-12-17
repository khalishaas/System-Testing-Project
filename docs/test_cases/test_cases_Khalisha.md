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
