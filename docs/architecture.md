# Kiến trúc hệ thống

Tài liệu này mô tả kiến trúc Domain-Driven Design (DDD) của hệ thống Meeting Management.

## Mục lục

- [Tổng quan kiến trúc](#tổng-quan-kiến-trúc)
- [Các layers](#các-layers)
- [Dependency Rules](#dependency-rules)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Ví dụ thực tế](#ví-dụ-thực-tế)

## Tổng quan kiến trúc

Hệ thống được xây dựng theo **Domain-Driven Design (DDD)** với AdonisJS v6, chia thành 4 layers chính:

```
┌─────────────────────────────────────┐
│   Presentation Layer (HTTP/API)     │
│   - Controllers                     │
│   - Validators                      │
│   - Transformers                    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Application Layer (Use Cases)     │
│   - Use Cases                       │
│   - DTOs                            │
│   - Mappers                         │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Domain Layer (Business Logic)     │
│   - Entities                        │
│   - Value Objects                   │
│   - Repository Interfaces           │
│   - Domain Services                 │
│   - Domain Events                   │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Infrastructure Layer              │
│   - Repository Implementations     │
│   - External Services               │
│   - Database Models (Lucid)         │
└─────────────────────────────────────┘
```

## Các layers

### 1. Domain Layer (`app/domain/`)

**Mục đích**: Chứa business logic cốt lõi, độc lập với framework và infrastructure.

#### Entities (`domain/entities/`)

- Rich domain models với business logic
- **KHÔNG** phụ thuộc framework (không import Lucid)
- Chứa business invariants và validation
- Phải có unique identity (ID)
- Có thể chứa business methods

**Ví dụ**:

```typescript
// app/domain/entities/Meeting.ts
export class Meeting {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly startTime: DateTime,
    public readonly endTime: DateTime,
  ) {
    this.validate()
  }

  private validate() {
    if (this.startTime >= this.endTime) {
      throw new DomainException('Start time must be before end time')
    }
  }

  // Business method
  public isOverlapping(other: Meeting): boolean {
    return this.startTime < other.endTime && this.endTime > other.startTime
  }
}
```

#### Value Objects (`domain/value-objects/`)

- Immutable objects, không có identity
- Equality dựa trên value, không phải identity
- Ví dụ: `Email.ts`, `Money.ts`, `Address.ts`

**Ví dụ**:

```typescript
// app/domain/value-objects/Email.ts
export class Email {
  constructor(private readonly value: string) {
    if (!this.isValid(value)) {
      throw new DomainException('Invalid email format')
    }
  }

  private isValid(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  public toString(): string {
    return this.value
  }

  public equals(other: Email): boolean {
    return this.value === other.value
  }
}
```

#### Repository Interfaces (`domain/repositories/`)

- Định nghĩa contracts cho data access
- Sử dụng TypeScript interfaces
- Methods trả về Domain Entities, không phải ORM Models
- Không có implementation details

**Ví dụ**:

```typescript
// app/domain/repositories/IMeetingRepository.ts
export interface IMeetingRepository {
  findById(id: string): Promise<Meeting | null>
  save(meeting: Meeting): Promise<void>
  findByDateRange(start: DateTime, end: DateTime): Promise<Meeting[]>
  delete(id: string): Promise<void>
}
```

#### Domain Services (`domain/services/`)

- Business logic không thuộc về một entity cụ thể
- Stateless services
- Ví dụ: `MeetingSchedulingService.ts`, `PricingService.ts`

**Quy tắc Domain Layer**:

✅ **ĐƯỢC**:
- Giữ pure business logic
- Sử dụng TypeScript types/interfaces
- Tạo entities rich với behavior

❌ **KHÔNG ĐƯỢC**:
- Import từ `@adonisjs/lucid` hoặc framework
- Import từ `app/infrastructure` hoặc `app/presentation`
- Phụ thuộc external libraries (trừ utilities như `luxon`)

### 2. Application Layer (`app/application/`)

**Mục đích**: Điều phối domain objects để thực hiện application tasks.

#### Use Cases (`application/use-cases/`)

- Một use case mỗi file
- Đặt tên với động từ: `CreateUserUseCase.ts`, `ScheduleMeetingUseCase.ts`
- Inject repository interfaces (không phải implementations)
- Trả về DTOs, không phải entities
- Xử lý application-level concerns (transactions, events)

**Ví dụ**:

```typescript
// app/application/use-cases/CreateMeetingUseCase.ts
export class CreateMeetingUseCase {
  constructor(private meetingRepository: IMeetingRepository) {}

  async execute(dto: CreateMeetingDto): Promise<MeetingResponseDto> {
    const meeting = new Meeting(
      generateId(),
      dto.title,
      DateTime.fromISO(dto.startTime),
      DateTime.fromISO(dto.endTime)
    )
    
    await this.meetingRepository.save(meeting)
    return MeetingMapper.toDto(meeting)
  }
}
```

#### DTOs (`application/dto/`)

- Plain data structures cho input/output
- Không có business logic
- Ví dụ: `CreateUserDto.ts`, `UserResponseDto.ts`

#### Mappers (`application/mappers/`)

- Chuyển đổi giữa Entities và DTOs
- Chuyển đổi giữa ORM Models và Entities
- Ví dụ: `UserMapper.ts`

**Quy tắc Application Layer**:

✅ **ĐƯỢC**:
- Điều phối domain objects
- Xử lý application workflows
- Sử dụng dependency injection

❌ **KHÔNG ĐƯỢC**:
- Import từ `app/presentation` hoặc `app/infrastructure`
- Chứa business logic (thuộc về domain)

### 3. Infrastructure Layer (`app/infrastructure/`)

**Mục đích**: Implement technical details và external integrations.

#### Repository Implementations (`infrastructure/repositories/`)

- Implement domain repository interfaces
- Sử dụng Lucid ORM Models
- Chuyển đổi giữa Models và Entities

**Ví dụ**:

```typescript
// app/infrastructure/repositories/LucidMeetingRepository.ts
export class LucidMeetingRepository implements IMeetingRepository {
  async findById(id: string): Promise<Meeting | null> {
    const model = await MeetingModel.find(id)
    return model ? MeetingMapper.toEntity(model) : null
  }

  async save(meeting: Meeting): Promise<void> {
    const model = await MeetingModel.findOrNew({ id: meeting.id })
    MeetingMapper.toModel(meeting, model)
    await model.save()
  }
}
```

#### External Services (`infrastructure/external/`)

- Third-party API clients
- Email services
- Payment gateways
- Ví dụ: `EmailService.ts`, `PaymentGateway.ts`

**Quy tắc Infrastructure Layer**:

✅ **ĐƯỢC**:
- Implement domain interfaces
- Xử lý technical concerns (database, HTTP, file system)
- Sử dụng AdonisJS services và packages

### 4. Presentation Layer (`app/presentation/`)

**Mục đích**: Xử lý HTTP requests và responses.

#### Controllers (`presentation/controllers/`)

- Thin controllers, delegate to use cases
- Xử lý HTTP concerns (request/response)
- Sử dụng validators cho input validation
- Trả về transformed responses

**Ví dụ**:

```typescript
// app/presentation/controllers/MeetingsController.ts
export default class MeetingsController {
  async store({ request, response }: HttpContext) {
    const data = await request.validateUsing(CreateMeetingValidator)
    const useCase = new CreateMeetingUseCase(/* inject repository */)
    const result = await useCase.execute(data)
    return response.created(result)
  }
}
```

#### Validators (`presentation/validators/`)

- Sử dụng VineJS cho request validation
- Ví dụ: `CreateUserValidator.ts`

#### Transformers (`presentation/transformers/`)

- Transform DTOs thành API responses
- Xử lý serialization
- Ví dụ: `UserTransformer.ts`

**Quy tắc Presentation Layer**:

✅ **ĐƯỢC**:
- Giữ controllers thin
- Validate input
- Transform output
- Xử lý HTTP status codes

❌ **KHÔNG ĐƯỢC**:
- Chứa business logic
- Truy cập trực tiếp repositories hoặc models
- Import từ `app/domain` (sử dụng application layer)

## Dependency Rules

### Dependency Flow (Strict)

```
Presentation → Application → Domain
Infrastructure → Domain (implements interfaces)
```

### Quy tắc nghiêm ngặt

**KHÔNG BAO GIỜ**:
- Domain → Application/Infrastructure/Presentation
- Application → Presentation/Infrastructure (trừ interfaces)
- Presentation → Domain/Infrastructure (trừ qua Application)

### Sơ đồ dependency

```
┌─────────────┐
│ Presentation│
└──────┬──────┘
       │ depends on
       ▼
┌─────────────┐
│ Application │
└──────┬──────┘
       │ depends on
       ▼
┌─────────────┐
│   Domain    │◄──────┐
└─────────────┘       │
                      │ implements
       ┌──────────────┘
       │
┌──────▼──────────────┐
│  Infrastructure     │
└─────────────────────┘
```

## Cấu trúc thư mục

```
apps/api/
├── app/
│   ├── domain/              # Domain Layer
│   │   ├── entities/         # Domain Entities
│   │   ├── value-objects/    # Value Objects
│   │   ├── repositories/     # Repository Interfaces
│   │   ├── services/         # Domain Services
│   │   └── events/           # Domain Events
│   │
│   ├── application/          # Application Layer
│   │   ├── use-cases/        # Application Use Cases
│   │   ├── dto/              # Data Transfer Objects
│   │   └── mappers/          # Entity/DTO Mappers
│   │
│   ├── infrastructure/       # Infrastructure Layer
│   │   ├── repositories/     # Repository Implementations
│   │   ├── external/         # External Services
│   │   └── persistence/      # Database-specific code
│   │
│   ├── presentation/         # Presentation Layer
│   │   ├── controllers/      # HTTP Controllers
│   │   ├── validators/       # Request Validators (VineJS)
│   │   └── transformers/      # Response Transformers
│   │
│   ├── models/               # Lucid ORM Models (Infrastructure)
│   ├── middleware/           # HTTP Middleware
│   └── exceptions/           # Exception Handlers
│
└── start/
    └── routes.ts             # Route Definitions
```

## Ví dụ thực tế

Xem file `.cursorrules` trong root để có ví dụ đầy đủ về cách tạo một feature Meeting từ Domain → Application → Infrastructure → Presentation.

## Best Practices

1. **Luôn bắt đầu từ Domain Layer**: Tạo entities và business logic trước
2. **Sử dụng Dependency Injection**: Inject interfaces, không phải implementations
3. **Giữ controllers thin**: Chỉ xử lý HTTP, delegate logic cho use cases
4. **Validate ở nhiều layers**: Presentation (input format), Domain (business rules)
5. **Sử dụng mappers**: Luôn chuyển đổi giữa layers thông qua mappers

## Tài liệu tham khảo

- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [AdonisJS Documentation](https://docs.adonisjs.com)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

