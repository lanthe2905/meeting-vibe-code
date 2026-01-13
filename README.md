# Meeting Management System

Hệ thống quản lý cuộc họp được xây dựng với kiến trúc Domain-Driven Design (DDD) sử dụng AdonisJS v6 và Next.js.

## 📋 Mục lục

- [Tổng quan](#tổng-quan)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Bắt đầu nhanh](#bắt-đầu-nhanh)
- [Tài liệu chi tiết](#tài-liệu-chi-tiết)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)

## Tổng quan

Đây là một monorepo được quản lý bởi Turborepo, bao gồm:

- **API Backend** (`apps/api`): AdonisJS v6 với kiến trúc DDD
- **Web Frontend** (`apps/web`): Next.js application
- **Docs** (`apps/docs`): Tài liệu hệ thống
- **Shared Packages**: Constants, UI components, TypeScript configs

## Cấu trúc dự án

```
meeting/
├── apps/
│   ├── api/          # AdonisJS v6 Backend API
│   ├── web/          # Next.js Frontend
│   └── docs/         # Documentation site
├── packages/
│   ├── constants/    # Shared constants
│   ├── ui/           # Shared UI components
│   ├── eslint-config/# ESLint configurations
│   └── typescript-config/ # TypeScript configurations
└── docs/             # Documentation files
```

## Bắt đầu nhanh

### Yêu cầu hệ thống

- Node.js >= 18
- pnpm >= 9.0.0
- SQLite (hoặc PostgreSQL/MySQL cho production)

### Cài đặt

```bash
# Clone repository
git clone <repository-url>
cd meeting

# Cài đặt dependencies
pnpm install

# Chạy tất cả services
pnpm dev
```

### Chạy từng service

```bash
# Chỉ chạy API
pnpm --filter api dev

# Chỉ chạy Web
pnpm --filter web dev

# Chỉ chạy Docs
pnpm --filter docs dev
```

### Truy cập

- **API**: http://localhost:3333
- **Web**: http://localhost:3000
- **Docs**: http://localhost:3001

## Tài liệu chi tiết

📖 **[Hướng dẫn bắt đầu](./docs/getting-started.md)**  
Hướng dẫn chi tiết về cài đặt, cấu hình và chạy hệ thống.

🏗️ **[Kiến trúc hệ thống](./docs/architecture.md)**  
Giải thích về kiến trúc DDD, các layers và quy tắc dependency.

💼 **[Nghiệp vụ hệ thống](./docs/business-logic.md)**  
Mô tả các tính năng nghiệp vụ, use cases và quy trình hoạt động.

👨‍💻 **[Hướng dẫn phát triển](./docs/development.md)**  
Quy trình phát triển, coding standards và best practices.

🔌 **[Tham khảo API](./docs/api-reference.md)**  
Tài liệu về các endpoints, request/response formats.

## Công nghệ sử dụng

### Backend
- **AdonisJS v6**: Node.js framework
- **Lucid ORM**: Database ORM
- **VineJS**: Validation library
- **TypeScript**: Type safety

### Frontend
- **Next.js 16**: React framework
- **React 19**: UI library
- **TypeScript**: Type safety

### Infrastructure
- **Turborepo**: Monorepo build system
- **pnpm**: Package manager
- **SQLite**: Database (development)
- **ESLint & Prettier**: Code quality

## Scripts

### Root level

```bash
pnpm dev          # Chạy tất cả services
pnpm build        # Build tất cả packages
pnpm lint         # Lint tất cả code
pnpm format       # Format code với Prettier
pnpm check-types  # Type check
```

### API specific

```bash
cd apps/api
pnpm dev          # Development server với HMR
pnpm build        # Build production
pnpm start        # Production server
pnpm test         # Run tests
```

### Web specific

```bash
cd apps/web
pnpm dev          # Development server
pnpm build        # Build production
pnpm start        # Production server
```

## License

UNLICENSED
