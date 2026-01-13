# Hướng dẫn bắt đầu

Tài liệu này hướng dẫn bạn cài đặt, cấu hình và chạy hệ thống Meeting Management từ đầu.

## Mục lục

- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Cấu hình môi trường](#cấu-hình-môi-trường)
- [Chạy hệ thống](#chạy-hệ-thống)
- [Kiểm tra cài đặt](#kiểm-tra-cài-đặt)
- [Xử lý lỗi thường gặp](#xử-lý-lỗi-thường-gặp)

## Yêu cầu hệ thống

### Phần mềm cần thiết

- **Node.js**: >= 18.0.0
- **pnpm**: >= 9.0.0
- **Git**: Để clone repository

### Kiểm tra phiên bản

```bash
node --version   # Phải >= 18.0.0
pnpm --version   # Phải >= 9.0.0
git --version
```

### Cài đặt pnpm (nếu chưa có)

```bash
# Windows (PowerShell)
iwr https://get.pnpm.io/install.ps1 -useb | iex

# macOS/Linux
curl -fsSL https://get.pnpm.io/install.sh | sh -

# Hoặc dùng npm
npm install -g pnpm
```

## Cài đặt

### 1. Clone repository

```bash
git clone <repository-url>
cd meeting
```

### 2. Cài đặt dependencies

```bash
# Cài đặt tất cả dependencies cho tất cả packages
pnpm install
```

Lệnh này sẽ:
- Cài đặt dependencies cho root
- Cài đặt dependencies cho tất cả apps (api, web, docs)
- Cài đặt dependencies cho tất cả packages (constants, ui, etc.)

### 3. Build shared packages

```bash
# Build các shared packages trước
pnpm --filter @repo/constants build
pnpm --filter @repo/ui build
```

## Cấu hình môi trường

### API Backend

Tạo file `.env` trong thư mục `apps/api/`:

```bash
cd apps/api
cp .env.example .env  # Nếu có file example
```

Cấu hình tối thiểu trong `.env`:

```env
NODE_ENV=development
PORT=3333
HOST=0.0.0.0
APP_KEY=your-app-key-here-min-32-characters
LOG_LEVEL=info
```

**Tạo APP_KEY**:

```bash
# Từ thư mục apps/api
node ace generate:key
```

Copy key được tạo vào file `.env`.

### Web Frontend

Frontend không cần file `.env` cho development, nhưng nếu cần cấu hình API URL:

```bash
cd apps/web
```

Tạo file `.env.local` (nếu cần):

```env
NEXT_PUBLIC_API_URL=http://localhost:3333
```

## Chạy hệ thống

### Chạy tất cả services (Khuyến nghị)

Từ thư mục root:

```bash
pnpm dev
```

Lệnh này sẽ chạy:
- API server tại http://localhost:3333
- Web app tại http://localhost:3000
- Docs tại http://localhost:3001

### Chạy từng service riêng lẻ

#### Chạy API Backend

```bash
# Từ root
pnpm --filter api dev

# Hoặc từ thư mục apps/api
cd apps/api
pnpm dev
```

API sẽ chạy tại: **http://localhost:3333**

#### Chạy Web Frontend

```bash
# Từ root
pnpm --filter web dev

# Hoặc từ thư mục apps/web
cd apps/web
pnpm dev
```

Web sẽ chạy tại: **http://localhost:3000**

#### Chạy Docs

```bash
# Từ root
pnpm --filter docs dev

# Hoặc từ thư mục apps/docs
cd apps/docs
pnpm dev
```

Docs sẽ chạy tại: **http://localhost:3001**

## Database Setup

### Chạy migrations

```bash
cd apps/api

# Chạy migrations
node ace migration:run

# Xem trạng thái migrations
node ace migration:status

# Rollback migration cuối cùng
node ace migration:rollback
```

### Tạo database mới (nếu dùng SQLite)

SQLite database sẽ được tạo tự động tại `apps/api/tmp/db.sqlite3` khi chạy migrations.

### Seed data (nếu có)

```bash
cd apps/api
node ace db:seed
```

## Kiểm tra cài đặt

### 1. Kiểm tra API

Mở browser hoặc dùng curl:

```bash
curl http://localhost:3333
```

Kết quả mong đợi:

```json
{
  "hello": "world",
  "message": "AdonisJS v6 API with shared constants",
  "status": 200,
  "endpoints": {
    "users": "/api/users",
    "meetings": "/api/meetings"
  }
}
```

### 2. Kiểm tra Web

Mở browser: http://localhost:3000

### 3. Kiểm tra Database

```bash
cd apps/api
node ace migration:status
```

Tất cả migrations phải có status `completed`.

## Xử lý lỗi thường gặp

### Lỗi: "Cannot find module '@repo/constants'"

**Nguyên nhân**: Shared packages chưa được build.

**Giải pháp**:

```bash
# Build shared packages
pnpm --filter @repo/constants build
pnpm --filter @repo/ui build

# Hoặc build tất cả
pnpm build
```

### Lỗi: "APP_KEY is required"

**Nguyên nhân**: File `.env` thiếu hoặc APP_KEY không hợp lệ.

**Giải pháp**:

```bash
cd apps/api
node ace generate:key
# Copy key vào file .env
```

### Lỗi: "Port 3333 already in use"

**Nguyên nhân**: Port đã được sử dụng bởi process khác.

**Giải pháp**:

```bash
# Windows
netstat -ano | findstr :3333
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3333 | xargs kill -9

# Hoặc đổi port trong .env
PORT=3334
```

### Lỗi: "Database connection failed"

**Nguyên nhân**: Database chưa được tạo hoặc cấu hình sai.

**Giải pháp**:

```bash
cd apps/api
# Chạy migrations để tạo database
node ace migration:run
```

### Lỗi: "pnpm: command not found"

**Nguyên nhân**: pnpm chưa được cài đặt.

**Giải pháp**: Xem phần [Cài đặt pnpm](#cài-đặt-pnpm-nếu-chưa-có)

### Lỗi TypeScript: "Cannot find type definitions"

**Nguyên nhân**: node_modules chưa được cài đặt đầy đủ.

**Giải pháp**:

```bash
# Xóa node_modules và cài lại
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install
```

## Bước tiếp theo

Sau khi cài đặt thành công:

1. 📖 Đọc [Kiến trúc hệ thống](./architecture.md) để hiểu cấu trúc code
2. 💼 Xem [Nghiệp vụ hệ thống](./business-logic.md) để hiểu các tính năng
3. 👨‍💻 Đọc [Hướng dẫn phát triển](./development.md) để bắt đầu code
4. 🔌 Tham khảo [API Reference](./api-reference.md) để xem các endpoints

## Hỗ trợ

Nếu gặp vấn đề không được liệt kê ở đây:

1. Kiểm tra logs trong console
2. Xem file `.cursorrules` để hiểu coding standards
3. Tạo issue trên repository

