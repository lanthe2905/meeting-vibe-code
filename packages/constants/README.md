# @repo/constants

Shared constants package for use in both Frontend and Backend applications.

## Usage

### Import all constants
```typescript
import { API_ENDPOINTS, HTTP_STATUS, ERROR_CODES } from "@repo/constants";
```

### Import specific modules
```typescript
import { API_ENDPOINTS } from "@repo/constants/api";
import { HTTP_STATUS } from "@repo/constants/http";
import { ERROR_CODES } from "@repo/constants/errors";
```

## Available Constants

- **API Endpoints**: API routes and endpoints
- **HTTP Status**: HTTP status codes
- **Error Codes**: Error codes and messages

## Examples

### Frontend Usage
```typescript
// In a React component
import { API_ENDPOINTS, HTTP_STATUS } from "@repo/constants";

const response = await fetch(API_ENDPOINTS.USERS);
if (response.status === HTTP_STATUS.OK) {
  // Handle success
}
```

### Backend Usage
```typescript
// In an API route
import { HTTP_STATUS, ERROR_CODES, ERROR_MESSAGES } from "@repo/constants";

return Response.json(
  { error: ERROR_MESSAGES[ERROR_CODES.NOT_FOUND] },
  { status: HTTP_STATUS.NOT_FOUND }
);
```



