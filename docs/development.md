# Hướng dẫn phát triển

Tài liệu này hướng dẫn quy trình phát triển, coding standards và best practices cho hệ thống Meeting Management.

## Mục lục

- [Quy trình phát triển](#quy-trình-phát-triển)
- [Coding Standards](#coding-standards)
- [Tạo feature mới](#tạo-feature-mới)
- [Testing](#testing)
- [Git Workflow](#git-workflow)
- [Debugging](#debugging)

## Quy trình phát triển

### 1. Tạo branch mới

```bash
# Từ main/master
git checkout -b feature/meeting-management
# hoặc
git checkout -b fix/meeting-validation-bug
```

### 2. Phát triển theo DDD

Luôn tuân theo thứ tự:
1. Domain Layer (Entities, Value Objects, Repository Interfaces)
2. Application Layer (DTOs, Use Cases, Mappers)
3. Infrastructure Layer (Repository Implementations, Models)
4. Presentation Layer (Controllers, Validators, Transformers)

### 3. Commit thường xuyên

```bash
git add .
git commit -m "feat: add Meeting entity with validation"
```

### 4. Test và lint

```bash
# Lint
pnpm lint

# Type check
pnpm check-types

# Test (nếu có)
pnpm test
```

### 5. Tạo Pull Request

- Mô tả rõ ràng những thay đổi
- Link đến issue liên quan (nếu có)
- Đảm bảo CI/CD pass

## Coding Standards

### Naming Conventions

#### Files

- **Entities**: PascalCase, singular (`User.ts`, `Meeting.ts`)
- **Value Objects**: PascalCase, descriptive (`Email.ts`, `MeetingStatus.ts`)
- **Repositories**: 
  - Interfaces: `I{Entity}Repository.ts` (`IMeetingRepository.ts`)
  - Implementations: `Lucid{Entity}Repository.ts` (`LucidMeetingRepository.ts`)
- **Use Cases**: `{Verb}{Entity}UseCase.ts` (`CreateMeetingUseCase.ts`)
- **DTOs**: `{Action}{Entity}Dto.ts` (`CreateMeetingDto.ts`, `MeetingResponseDto.ts`)
- **Controllers**: `{Entity}Controller.ts` (`MeetingsController.ts`)
- **Validators**: `{Action}{Entity}Validator.ts` (`CreateMeetingValidator.ts`)

#### Classes

- Match file names
- Use PascalCase
- Be descriptive

#### Methods

- Use camelCase
- Use verbs for actions: `create`, `update`, `delete`, `find`, `schedule`
- Be clear about intent

#### Variables

- Use camelCase
- Use descriptive names
- Avoid abbreviations

### Code Style

#### TypeScript

```typescript
// ✅ Good
export class Meeting {
  constructor(
    public readonly id: string,
    public readonly title: string,
  ) {}
}

// ❌ Bad
export class meeting {
  constructor(id: string, title: string) {
    this.id = id
    this.title = title
  }
}
```

#### Imports

```typescript
// ✅ Good - Grouped and sorted
import { DateTime } from 'luxon'
import type { HttpContext } from '@adonisjs/core/http'

import { Meeting } from '#domain/entities/meeting'
import { CreateMeetingDto } from '#application/dto/create-meeting-dto'
import { CreateMeetingUseCase } from '#application/use-cases/create-meeting-use-case'

// ❌ Bad - Unorganized
import { CreateMeetingUseCase } from '#application/use-cases/create-meeting-use-case'
import { DateTime } from 'luxon'
import { Meeting } from '#domain/entities/meeting'
```

### Comments và Documentation

```typescript
/**
 * Creates a new meeting in the system.
 * 
 * @param dto - Meeting creation data
 * @returns Created meeting response
 * @throws {DomainException} If meeting time is invalid
 */
export class CreateMeetingUseCase {
  // ...
}
```

## Tạo feature mới

### Ví dụ: Tạo tính năng "Tạo cuộc họp"

#### Bước 1: Domain Layer

**1.1. Tạo Entity**

```typescript
// app/domain/entities/Meeting.ts
export class Meeting {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly startTime: DateTime,
    public readonly endTime: DateTime,
    public readonly organizerId: string,
  ) {
    this.validate()
  }

  private validate() {
    if (this.startTime >= this.endTime) {
      throw new DomainException('Start time must be before end time')
    }
  }
}
```

**1.2. Tạo Repository Interface**

```typescript
// app/domain/repositories/IMeetingRepository.ts
export interface IMeetingRepository {
  findById(id: string): Promise<Meeting | null>
  save(meeting: Meeting): Promise<void>
  findByDateRange(start: DateTime, end: DateTime): Promise<Meeting[]>
}
```

#### Bước 2: Application Layer

**2.1. Tạo DTOs**

```typescript
// app/application/dto/CreateMeetingDto.ts
export interface CreateMeetingDto {
  title: string
  startTime: string
  endTime: string
  organizerId: string
}

// app/application/dto/MeetingResponseDto.ts
export interface MeetingResponseDto {
  id: string
  title: string
  startTime: string
  endTime: string
  organizerId: string
}
```

**2.2. Tạo Use Case**

```typescript
// app/application/use-cases/CreateMeetingUseCase.ts
export class CreateMeetingUseCase {
  constructor(private meetingRepository: IMeetingRepository) {}

  async execute(dto: CreateMeetingDto): Promise<MeetingResponseDto> {
    const meeting = new Meeting(
      generateId(),
      dto.title,
      DateTime.fromISO(dto.startTime),
      DateTime.fromISO(dto.endTime),
      dto.organizerId
    )
    
    await this.meetingRepository.save(meeting)
    return MeetingMapper.toDto(meeting)
  }
}
```

**2.3. Tạo Mapper**

```typescript
// app/application/mappers/MeetingMapper.ts
export class MeetingMapper {
  static toDto(meeting: Meeting): MeetingResponseDto {
    return {
      id: meeting.id,
      title: meeting.title,
      startTime: meeting.startTime.toISO(),
      endTime: meeting.endTime.toISO(),
      organizerId: meeting.organizerId,
    }
  }

  static toEntity(model: MeetingModel): Meeting {
    return new Meeting(
      model.id,
      model.title,
      DateTime.fromJSDate(model.startTime),
      DateTime.fromJSDate(model.endTime),
      model.organizerId
    )
  }
}
```

#### Bước 3: Infrastructure Layer

**3.1. Tạo Model (Lucid)**

```typescript
// app/models/meeting.ts
import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class MeetingModel extends BaseModel {
  @column({ isPrimary: true })
  declare id: string

  @column()
  declare title: string

  @column.dateTime()
  declare startTime: DateTime

  @column.dateTime()
  declare endTime: DateTime

  @column()
  declare organizerId: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
```

**3.2. Tạo Migration**

```bash
cd apps/api
node ace make:migration create_meetings_table
```

```typescript
// database/migrations/xxxxx_create_meetings_table.ts
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'meetings'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary()
      table.string('title').notNullable()
      table.dateTime('start_time').notNullable()
      table.dateTime('end_time').notNullable()
      table.uuid('organizer_id').notNullable()
      table.timestamps(true, true)
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
```

**3.3. Tạo Repository Implementation**

```typescript
// app/infrastructure/repositories/LucidMeetingRepository.ts
import { IMeetingRepository } from '#domain/repositories/i-meeting-repository'
import { Meeting } from '#domain/entities/meeting'
import MeetingModel from '#models/meeting'
import { MeetingMapper } from '#application/mappers/meeting-mapper'

export class LucidMeetingRepository implements IMeetingRepository {
  async findById(id: string): Promise<Meeting | null> {
    const model = await MeetingModel.find(id)
    return model ? MeetingMapper.toEntity(model) : null
  }

  async save(meeting: Meeting): Promise<void> {
    const model = await MeetingModel.findOrNew({ id: meeting.id })
    model.title = meeting.title
    model.startTime = meeting.startTime.toJSDate()
    model.endTime = meeting.endTime.toJSDate()
    model.organizerId = meeting.organizerId
    await model.save()
  }

  async findByDateRange(start: DateTime, end: DateTime): Promise<Meeting[]> {
    const models = await MeetingModel
      .query()
      .where('start_time', '>=', start.toJSDate())
      .where('end_time', '<=', end.toJSDate())
    
    return models.map(MeetingMapper.toEntity)
  }
}
```

#### Bước 4: Presentation Layer

**4.1. Tạo Validator**

```typescript
// app/presentation/validators/CreateMeetingValidator.ts
import vine from '@vinejs/vine'

export const createMeetingValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(3).maxLength(255),
    startTime: vine.string().isoDateTime(),
    endTime: vine.string().isoDateTime(),
    organizerId: vine.string().uuid(),
  })
)
```

**4.2. Tạo Controller**

```typescript
// app/presentation/controllers/MeetingsController.ts
import type { HttpContext } from '@adonisjs/core/http'
import { CreateMeetingUseCase } from '#application/use-cases/create-meeting-use-case'
import { createMeetingValidator } from '#presentation/validators/create-meeting-validator'
import { LucidMeetingRepository } from '#infrastructure/repositories/lucid-meeting-repository'

export default class MeetingsController {
  async store({ request, response }: HttpContext) {
    const data = await request.validateUsing(createMeetingValidator)
    
    const repository = new LucidMeetingRepository()
    const useCase = new CreateMeetingUseCase(repository)
    const result = await useCase.execute(data)
    
    return response.created(result)
  }
}
```

**4.3. Thêm Routes**

```typescript
// start/routes.ts
import router from '@adonisjs/core/services/router'
import MeetingsController from '#presentation/controllers/meetings-controller'

router.post('/api/meetings', [MeetingsController, 'store'])
```

## Testing

### Unit Tests

Test domain entities và value objects:

```typescript
// tests/unit/domain/entities/meeting.spec.ts
import { test } from '@japa/runner'
import { Meeting } from '#domain/entities/meeting'
import { DateTime } from 'luxon'

test.group('Meeting Entity', () => {
  test('should throw error if start time is after end time', ({ assert }) => {
    assert.throws(() => {
      new Meeting(
        '1',
        'Test Meeting',
        DateTime.now().plus({ hours: 2 }),
        DateTime.now().plus({ hours: 1 }),
        'user-1'
      )
    }, 'Start time must be before end time')
  })
})
```

### Integration Tests

Test use cases với repository implementations:

```typescript
// tests/integration/application/use-cases/create-meeting.spec.ts
import { test } from '@japa/runner'
import { CreateMeetingUseCase } from '#application/use-cases/create-meeting-use-case'

test.group('CreateMeetingUseCase', () => {
  test('should create meeting successfully', async ({ assert }) => {
    // Test implementation
  })
})
```

### E2E Tests

Test controllers và routes:

```typescript
// tests/e2e/meetings.spec.ts
import { test } from '@japa/runner'
import { testClient } from '@japa/api-client'

test.group('Meetings API', () => {
  test('POST /api/meetings should create meeting', async ({ assert }) => {
    const client = testClient()
    const response = await client.post('/api/meetings').json({
      title: 'Test Meeting',
      startTime: '2024-01-01T10:00:00Z',
      endTime: '2024-01-01T11:00:00Z',
      organizerId: 'user-1',
    })
    
    assert.equal(response.status(), 201)
  })
})
```

## Git Workflow

### Commit Messages

Sử dụng [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add meeting creation feature
fix: meeting time validation
fix(api): handle null organizer
docs: update architecture documentation
refactor: simplify meeting mapper
test: add meeting entity tests
chore: update dependencies
```

### Branch Naming

- `feature/meeting-management` - Tính năng mới
- `fix/meeting-validation-bug` - Sửa lỗi
- `refactor/meeting-repository` - Refactor code
- `docs/api-reference` - Cập nhật tài liệu

## Debugging

### API Debugging

```bash
# Chạy với debug logs
cd apps/api
LOG_LEVEL=debug pnpm dev
```

### Database Debugging

```bash
# Xem SQL queries
cd apps/api
# Enable query logging trong config/database.ts
```

### Frontend Debugging

```bash
# Chạy với React DevTools
cd apps/web
pnpm dev
# Mở browser DevTools
```

## Best Practices

1. **Luôn validate ở Domain Layer**: Business rules phải ở entities
2. **Sử dụng Dependency Injection**: Inject interfaces, không phải implementations
3. **Giữ controllers thin**: Chỉ xử lý HTTP, delegate cho use cases
4. **Sử dụng mappers**: Luôn chuyển đổi giữa layers
5. **Write tests**: Test domain logic trước, sau đó test use cases
6. **Commit thường xuyên**: Small, focused commits
7. **Review code**: Luôn review code trước khi merge

## Tài liệu liên quan

- [Kiến trúc hệ thống](./architecture.md)
- [Nghiệp vụ hệ thống](./business-logic.md)
- [API Reference](./api-reference.md)
- [.cursorrules](../.cursorrules) - Coding rules chi tiết

