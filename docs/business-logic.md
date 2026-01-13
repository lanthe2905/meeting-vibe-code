# Nghiệp vụ hệ thống

Tài liệu này mô tả các tính năng nghiệp vụ, use cases và quy trình hoạt động của hệ thống Meeting Management.

## Mục lục

- [Tổng quan nghiệp vụ](#tổng-quan-nghiệp-vụ)
- [Các tính năng chính](#các-tính-năng-chính)
- [Use Cases](#use-cases)
- [Quy trình nghiệp vụ](#quy-trình-nghiệp-vụ)
- [Business Rules](#business-rules)
- [Domain Models](#domain-models)

## Tổng quan nghiệp vụ

Hệ thống Meeting Management được thiết kế để quản lý các cuộc họp trong tổ chức, bao gồm:

- Tạo và quản lý cuộc họp
- Quản lý người tham gia
- Lên lịch và nhắc nhở
- Theo dõi trạng thái cuộc họp

## Các tính năng chính

### 1. Quản lý Cuộc họp (Meeting Management)

#### Tạo cuộc họp
- Tạo cuộc họp mới với thông tin cơ bản
- Thiết lập thời gian bắt đầu và kết thúc
- Thêm mô tả và ghi chú
- Gán người tổ chức

#### Cập nhật cuộc họp
- Chỉnh sửa thông tin cuộc họp
- Thay đổi thời gian (với validation)
- Cập nhật danh sách người tham gia

#### Xóa cuộc họp
- Xóa cuộc họp (soft delete hoặc hard delete)
- Xử lý các ràng buộc liên quan

#### Tìm kiếm và lọc
- Tìm kiếm cuộc họp theo tiêu đề
- Lọc theo ngày tháng
- Lọc theo người tổ chức
- Lọc theo trạng thái

### 2. Quản lý Người tham gia (Participant Management)

#### Thêm người tham gia
- Thêm người tham gia vào cuộc họp
- Gửi thông báo mời tham gia
- Xác nhận tham gia

#### Xóa người tham gia
- Xóa người tham gia khỏi cuộc họp
- Gửi thông báo hủy mời

### 3. Validation và Business Rules

#### Validation thời gian
- Thời gian bắt đầu phải trước thời gian kết thúc
- Cuộc họp không được trùng lặp với cuộc họp khác của cùng người tổ chức
- Thời gian cuộc họp phải trong tương lai (hoặc cho phép quá khứ tùy nghiệp vụ)

#### Quyền truy cập
- Chỉ người tổ chức mới có thể chỉnh sửa/xóa cuộc họp
- Người tham gia chỉ có thể xem thông tin cuộc họp

## Use Cases

### UC-001: Tạo cuộc họp mới

**Actor**: Người dùng (User)

**Preconditions**:
- Người dùng đã đăng nhập
- Có quyền tạo cuộc họp

**Main Flow**:
1. Người dùng điền form tạo cuộc họp
2. Hệ thống validate thông tin
3. Hệ thống kiểm tra trùng lặp thời gian
4. Hệ thống tạo cuộc họp
5. Hệ thống gửi thông báo cho người tham gia (nếu có)
6. Hệ thống trả về thông tin cuộc họp đã tạo

**Alternative Flows**:
- 3a. Thời gian trùng lặp → Hiển thị cảnh báo
- 3b. Thông tin không hợp lệ → Hiển thị lỗi validation

**Postconditions**:
- Cuộc họp được tạo thành công trong hệ thống

### UC-002: Cập nhật cuộc họp

**Actor**: Người tổ chức (Organizer)

**Preconditions**:
- Cuộc họp đã tồn tại
- Người dùng là người tổ chức của cuộc họp

**Main Flow**:
1. Người tổ chức mở form chỉnh sửa
2. Cập nhật thông tin cần thiết
3. Hệ thống validate thông tin mới
4. Hệ thống kiểm tra trùng lặp thời gian (nếu thay đổi thời gian)
5. Hệ thống cập nhật cuộc họp
6. Hệ thống gửi thông báo cập nhật cho người tham gia
7. Hệ thống trả về thông tin cuộc họp đã cập nhật

**Alternative Flows**:
- 4a. Thời gian trùng lặp → Hiển thị cảnh báo
- 4b. Thông tin không hợp lệ → Hiển thị lỗi validation

**Postconditions**:
- Cuộc họp được cập nhật với thông tin mới

### UC-003: Xem danh sách cuộc họp

**Actor**: Người dùng (User)

**Preconditions**:
- Người dùng đã đăng nhập

**Main Flow**:
1. Người dùng truy cập trang danh sách cuộc họp
2. Hệ thống lấy danh sách cuộc họp (có thể filter)
3. Hệ thống hiển thị danh sách cuộc họp

**Alternative Flows**:
- 2a. Có filter → Áp dụng filter trước khi lấy danh sách

**Postconditions**:
- Người dùng thấy danh sách cuộc họp

### UC-004: Xóa cuộc họp

**Actor**: Người tổ chức (Organizer)

**Preconditions**:
- Cuộc họp đã tồn tại
- Người dùng là người tổ chức

**Main Flow**:
1. Người tổ chức chọn xóa cuộc họp
2. Hệ thống xác nhận hành động
3. Hệ thống xóa cuộc họp
4. Hệ thống gửi thông báo hủy cho người tham gia
5. Hệ thống trả về kết quả thành công

**Alternative Flows**:
- 2a. Người dùng hủy → Không xóa cuộc họp

**Postconditions**:
- Cuộc họp bị xóa khỏi hệ thống

## Quy trình nghiệp vụ

### Quy trình tạo cuộc họp

```
┌─────────────┐
│   User      │
└──────┬──────┘
       │ 1. Tạo cuộc họp
       ▼
┌─────────────────┐
│  Presentation    │
│  (Controller)    │
└──────┬───────────┘
       │ 2. Validate input
       ▼
┌─────────────────┐
│  Application    │
│  (Use Case)     │
└──────┬───────────┘
       │ 3. Business logic
       ▼
┌─────────────────┐
│    Domain       │
│  (Entity)       │
└──────┬───────────┘
       │ 4. Validate business rules
       ▼
┌─────────────────┐
│ Infrastructure  │
│ (Repository)    │
└──────┬───────────┘
       │ 5. Save to database
       ▼
┌─────────────────┐
│   Database      │
└─────────────────┘
```

### Quy trình cập nhật cuộc họp

1. **Validate quyền**: Kiểm tra người dùng có phải người tổ chức không
2. **Validate dữ liệu**: Kiểm tra format và business rules
3. **Kiểm tra trùng lặp**: Nếu thay đổi thời gian, kiểm tra trùng lặp
4. **Cập nhật**: Lưu thay đổi vào database
5. **Thông báo**: Gửi thông báo cho người tham gia

## Business Rules

### BR-001: Validation thời gian

- **Rule**: Thời gian bắt đầu phải trước thời gian kết thúc
- **Location**: Domain Entity (`Meeting.validate()`)
- **Error Message**: "Start time must be before end time"

### BR-002: Không trùng lặp cuộc họp

- **Rule**: Một người tổ chức không thể có 2 cuộc họp trùng thời gian
- **Location**: Domain Service (`MeetingSchedulingService`)
- **Error Message**: "Meeting time overlaps with existing meeting"

### BR-003: Quyền chỉnh sửa

- **Rule**: Chỉ người tổ chức mới có thể chỉnh sửa/xóa cuộc họp
- **Location**: Application Layer (Use Case)
- **Error Message**: "Only organizer can modify this meeting"

### BR-004: Thời gian trong tương lai

- **Rule**: Cuộc họp phải được tạo với thời gian trong tương lai (tùy chọn)
- **Location**: Domain Entity hoặc Use Case
- **Error Message**: "Meeting time must be in the future"

## Domain Models

### Meeting Entity

```typescript
class Meeting {
  id: string
  title: string
  description?: string
  startTime: DateTime
  endTime: DateTime
  organizerId: string
  status: MeetingStatus
  createdAt: DateTime
  updatedAt: DateTime

  // Business methods
  validate(): void
  isOverlapping(other: Meeting): boolean
  isUpcoming(): boolean
  canBeModifiedBy(userId: string): boolean
}
```

### MeetingStatus Value Object

```typescript
enum MeetingStatus {
  SCHEDULED = 'scheduled'
  IN_PROGRESS = 'in_progress'
  COMPLETED = 'completed'
  CANCELLED = 'cancelled'
}
```

### Participant Entity (nếu có)

```typescript
class Participant {
  id: string
  meetingId: string
  userId: string
  status: ParticipantStatus
  invitedAt: DateTime
  respondedAt?: DateTime
}
```

## API Endpoints

Xem chi tiết trong [API Reference](./api-reference.md)

### Meetings

- `POST /api/meetings` - Tạo cuộc họp mới
- `GET /api/meetings` - Lấy danh sách cuộc họp
- `GET /api/meetings/:id` - Lấy chi tiết cuộc họp
- `PUT /api/meetings/:id` - Cập nhật cuộc họp
- `DELETE /api/meetings/:id` - Xóa cuộc họp

## Tài liệu liên quan

- [Kiến trúc hệ thống](./architecture.md) - Hiểu cấu trúc code
- [Hướng dẫn phát triển](./development.md) - Cách implement features
- [API Reference](./api-reference.md) - Chi tiết API endpoints

