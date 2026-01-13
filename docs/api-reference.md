# API Reference

Tài liệu này mô tả chi tiết các API endpoints của hệ thống Meeting Management.

## Mục lục

- [Base URL](#base-url)
- [Authentication](#authentication)
- [Error Handling](#error-handling)
- [Endpoints](#endpoints)
- [Data Models](#data-models)

## Base URL

```
Development: http://localhost:3333
Production:  https://api.example.com
```

## Authentication

Hệ thống sử dụng Access Token authentication.

### Headers

```
Authorization: Bearer {access_token}
Content-Type: application/json
```

### Lấy Access Token

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response**:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

## Error Handling

### Error Response Format

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "Error detail for this field"
  }
}
```

### HTTP Status Codes

- `200 OK` - Request thành công
- `201 Created` - Resource được tạo thành công
- `400 Bad Request` - Request không hợp lệ
- `401 Unauthorized` - Chưa authenticate
- `403 Forbidden` - Không có quyền
- `404 Not Found` - Resource không tồn tại
- `422 Unprocessable Entity` - Validation error
- `500 Internal Server Error` - Server error

### Error Codes

Xem `packages/constants/src/errors.ts` để biết danh sách đầy đủ error codes.

## Endpoints

### Meetings

#### Tạo cuộc họp mới

```http
POST /api/meetings
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Team Meeting",
  "startTime": "2024-01-15T10:00:00Z",
  "endTime": "2024-01-15T11:00:00Z",
  "description": "Weekly team sync",
  "organizerId": "user-uuid"
}
```

**Response** (201 Created):

```json
{
  "id": "meeting-uuid",
  "title": "Team Meeting",
  "startTime": "2024-01-15T10:00:00Z",
  "endTime": "2024-01-15T11:00:00Z",
  "description": "Weekly team sync",
  "organizerId": "user-uuid",
  "status": "scheduled",
  "createdAt": "2024-01-10T08:00:00Z",
  "updatedAt": "2024-01-10T08:00:00Z"
}
```

**Validation Errors** (422):

```json
{
  "error": "Validation failed",
  "code": "VALIDATION_ERROR",
  "details": {
    "title": "Title must be at least 3 characters",
    "startTime": "Start time must be before end time"
  }
}
```

#### Lấy danh sách cuộc họp

```http
GET /api/meetings?startDate=2024-01-01&endDate=2024-01-31&organizerId=user-uuid
Authorization: Bearer {token}
```

**Query Parameters**:

- `startDate` (optional): ISO date string - Lọc từ ngày
- `endDate` (optional): ISO date string - Lọc đến ngày
- `organizerId` (optional): UUID - Lọc theo người tổ chức
- `status` (optional): `scheduled` | `in_progress` | `completed` | `cancelled`
- `page` (optional): number - Số trang (default: 1)
- `limit` (optional): number - Số items mỗi trang (default: 20)

**Response** (200 OK):

```json
{
  "data": [
    {
      "id": "meeting-uuid-1",
      "title": "Team Meeting",
      "startTime": "2024-01-15T10:00:00Z",
      "endTime": "2024-01-15T11:00:00Z",
      "organizerId": "user-uuid",
      "status": "scheduled"
    }
  ],
  "meta": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "totalPages": 5
  }
}
```

#### Lấy chi tiết cuộc họp

```http
GET /api/meetings/{id}
Authorization: Bearer {token}
```

**Response** (200 OK):

```json
{
  "id": "meeting-uuid",
  "title": "Team Meeting",
  "description": "Weekly team sync",
  "startTime": "2024-01-15T10:00:00Z",
  "endTime": "2024-01-15T11:00:00Z",
  "organizerId": "user-uuid",
  "organizer": {
    "id": "user-uuid",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "status": "scheduled",
  "createdAt": "2024-01-10T08:00:00Z",
  "updatedAt": "2024-01-10T08:00:00Z"
}
```

**Error** (404 Not Found):

```json
{
  "error": "Meeting not found",
  "code": "NOT_FOUND"
}
```

#### Cập nhật cuộc họp

```http
PUT /api/meetings/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Team Meeting",
  "startTime": "2024-01-15T11:00:00Z",
  "endTime": "2024-01-15T12:00:00Z",
  "description": "Updated description"
}
```

**Response** (200 OK):

```json
{
  "id": "meeting-uuid",
  "title": "Updated Team Meeting",
  "startTime": "2024-01-15T11:00:00Z",
  "endTime": "2024-01-15T12:00:00Z",
  "description": "Updated description",
  "updatedAt": "2024-01-10T09:00:00Z"
}
```

**Error** (403 Forbidden):

```json
{
  "error": "Only organizer can modify this meeting",
  "code": "FORBIDDEN"
}
```

#### Xóa cuộc họp

```http
DELETE /api/meetings/{id}
Authorization: Bearer {token}
```

**Response** (200 OK):

```json
{
  "message": "Meeting deleted successfully"
}
```

**Error** (403 Forbidden):

```json
{
  "error": "Only organizer can delete this meeting",
  "code": "FORBIDDEN"
}
```

### Users (nếu có)

#### Lấy thông tin user hiện tại

```http
GET /api/users/me
Authorization: Bearer {token}
```

**Response** (200 OK):

```json
{
  "id": "user-uuid",
  "email": "user@example.com",
  "name": "User Name",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

## Data Models

### Meeting

```typescript
interface Meeting {
  id: string                    // UUID
  title: string                 // 3-255 characters
  description?: string          // Optional
  startTime: string            // ISO 8601 datetime
  endTime: string              // ISO 8601 datetime
  organizerId: string          // UUID
  status: MeetingStatus        // scheduled | in_progress | completed | cancelled
  createdAt: string            // ISO 8601 datetime
  updatedAt: string            // ISO 8601 datetime
}

enum MeetingStatus {
  SCHEDULED = 'scheduled'
  IN_PROGRESS = 'in_progress'
  COMPLETED = 'completed'
  CANCELLED = 'cancelled'
}
```

### User

```typescript
interface User {
  id: string                   // UUID
  email: string                 // Valid email format
  name: string                 // 1-255 characters
  createdAt: string            // ISO 8601 datetime
  updatedAt: string            // ISO 8601 datetime
}
```

### Pagination

```typescript
interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}
```

## Rate Limiting

API có rate limiting để bảo vệ server:

- **Default**: 100 requests per minute per IP
- **Authenticated**: 1000 requests per minute per user

**Response khi vượt limit** (429 Too Many Requests):

```json
{
  "error": "Too many requests",
  "code": "RATE_LIMIT_EXCEEDED",
  "retryAfter": 60
}
```

## CORS

API hỗ trợ CORS cho các origins được cấu hình trong `config/cors.ts`.

## Tài liệu liên quan

- [Hướng dẫn bắt đầu](./getting-started.md)
- [Nghiệp vụ hệ thống](./business-logic.md)
- [Hướng dẫn phát triển](./development.md)

## Examples

### cURL

```bash
# Tạo cuộc họp
curl -X POST http://localhost:3333/api/meetings \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Team Meeting",
    "startTime": "2024-01-15T10:00:00Z",
    "endTime": "2024-01-15T11:00:00Z",
    "organizerId": "user-uuid"
  }'
```

### JavaScript (Fetch)

```javascript
const response = await fetch('http://localhost:3333/api/meetings', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'Team Meeting',
    startTime: '2024-01-15T10:00:00Z',
    endTime: '2024-01-15T11:00:00Z',
    organizerId: 'user-uuid',
  }),
})

const data = await response.json()
```

### TypeScript (Axios)

```typescript
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3333/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Create meeting
const meeting = await api.post('/meetings', {
  title: 'Team Meeting',
  startTime: '2024-01-15T10:00:00Z',
  endTime: '2024-01-15T11:00:00Z',
  organizerId: 'user-uuid',
})
```

