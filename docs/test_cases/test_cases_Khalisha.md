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
| **Response Body** | JSON response containing 23 fields, including bot ID, username, and `"bot": true` |
| **Log Console** | GET https://discord.com/api/v10/users/@me |
| **Test Result** | PASSED |

### Response Body

```json
{
  "id": "1580239138949562470",
  "username": "System Testing Project",
  "avatar": null,
  "discriminator": "0860",
  "public_flags": 0,
  "flags": 0,
  "bot": true,
  "banner": null,
  "accent_color": null,
  "global_name": null,
  "avatar_decoration_data": null,
  "collectibles": null,
  "display_name_styles": null,
  "banner_color": null,
  "clan": null,
  "primary_guild": null,
  "mfa_enabled": false,
  "locale": "en-US",
  "premium_type": 0,
  "email": null,
  "verified": true,
  "bio": ""
}
```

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
