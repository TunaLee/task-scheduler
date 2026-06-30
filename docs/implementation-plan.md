# Implementation Plan: 업무 관리 툴 1차

## 1. 목적

[docs/prd.md](C:/Users/dongw/test/task-tool/docs/prd.md)를 기준으로, 현재 인증 기반 보일러플레이트에 `Task`와 `Comment` 도메인을 추가하는 구현 순서를 정리한다.

이 문서는 실제 코딩 순서, 파일 경계, 테스트 포인트, 의존 관계를 명확히 해 구현 중 되돌림을 줄이는 것을 목표로 한다.

## 2. 현재 베이스

현재 프로젝트는 아래 구조를 이미 갖고 있다.

- `User` 단일 모델과 Prisma 기반 사용자 저장
- 이메일/비밀번호 기반 인증
- 세션 쿠키 기반 보호 라우트
- `src/features/auth`, `src/features/users` 중심 도메인 구조
- `useActionState + server actions + FormState` 패턴

즉 이번 구현은 기존 구조를 확장하는 형태가 가장 자연스럽다.

## 3. 권장 구현 원칙

- 페이지는 얇게 유지하고 비즈니스 로직은 `src/features/tasks`, `src/features/comments`에 둔다.
- 권한 검사는 UI와 서버 양쪽 모두에서 강제한다.
- 다중 담당자는 Prisma 관계로 모델링한다.
- 목록 기능은 서버 쿼리 기준으로 검색/필터/정렬을 처리한다.
- 삭제는 낙관적으로 단순 처리하되, 서버에서 최종 권한 검증을 반드시 수행한다.

## 4. 데이터 모델 설계

### 4.1 Prisma 모델

추가 대상:

- `Task`
- `Comment`

기존 `User`와의 관계:

- `User` 1 : N `createdTasks`
- `User` N : M `assignedTasks`
- `User` 1 : N `comments`

권장 스키마 개요:

```prisma
model User {
  id             String    @id @default(cuid())
  email          String    @unique
  passwordHash   String
  name           String?
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt
  createdTasks   Task[]    @relation("TaskCreator")
  assignedTasks  Task[]    @relation("TaskAssignees")
  comments       Comment[]
}

model Task {
  id          String      @id @default(cuid())
  title       String
  description String
  status      TaskStatus  @default(TODO)
  creatorId   String
  creator     User        @relation("TaskCreator", fields: [creatorId], references: [id], onDelete: Cascade)
  assignees   User[]      @relation("TaskAssignees")
  comments    Comment[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

model Comment {
  id        String   @id @default(cuid())
  content   String
  taskId    String
  authorId  String
  task      Task     @relation(fields: [taskId], references: [id], onDelete: Cascade)
  author    User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum TaskStatus {
  TODO
  IN_PROGRESS
  DONE
}
```

### 4.2 상태 표현

DB와 코드 내부에서는 아래 enum 값을 권장한다.

- `TODO`
- `IN_PROGRESS`
- `DONE`

UI 표시값은 한국어로 매핑한다.

이렇게 하면 정렬, 필터, 검증, 조건 분기가 더 단순해진다.

## 5. 도메인 구조

### 5.1 새 폴더

- `src/features/tasks/`
- `src/features/comments/`

### 5.2 권장 파일 구성

`src/features/tasks/`

- `actions.ts`
- `queries.ts`
- `validation.ts`
- `permissions.ts`
- `constants.ts`
- `components/TaskForm.tsx`
- `components/TaskList.tsx`
- `components/TaskFilters.tsx`
- `components/TaskStatusBadge.tsx`
- `components/TaskDetail.tsx`
- `components/DeleteTaskButton.tsx`

`src/features/comments/`

- `actions.ts`
- `validation.ts`
- `permissions.ts`
- `components/CommentForm.tsx`
- `components/CommentList.tsx`
- `components/DeleteCommentButton.tsx`

## 6. 라우팅 설계

기존 보호 레이아웃 아래에 추가한다.

- `src/app/(protected)/tasks/page.tsx`
- `src/app/(protected)/tasks/new/page.tsx`
- `src/app/(protected)/tasks/[taskId]/page.tsx`
- `src/app/(protected)/tasks/[taskId]/edit/page.tsx`

추가로 보호 레이아웃 네비게이션에 `/tasks` 링크를 넣는다.

## 7. 서버 설계

### 7.1 Tasks Queries

권장 조회 함수:

- `getTaskList(params)`
- `getTaskById(taskId)`
- `getAssignableUsers()`

`getTaskList(params)`는 아래를 처리해야 한다.

- 검색어
- 상태 필터
- `createdByMe`
- `assignedToMe`
- 정렬

권장 파라미터 예시:

```ts
type TaskListParams = {
  q?: string
  status?: 'TODO' | 'IN_PROGRESS' | 'DONE'
  scope?: 'all' | 'created' | 'assigned'
  sort?: 'createdAt-desc' | 'updatedAt-desc' | 'status'
}
```

### 7.2 Tasks Actions

권장 액션:

- `createTask`
- `updateTask`
- `deleteTask`
- `changeTaskStatus`

설계 원칙:

- `createTask`는 현재 사용자 ID를 등록자로 저장한다.
- `updateTask`는 등록자/담당자만 허용한다.
- `deleteTask`는 등록자/담당자만 허용한다.
- `changeTaskStatus`는 등록자/담당자만 허용한다.
- 변경 후 `/tasks`, `/tasks/[taskId]`를 적절히 revalidate 한다.

### 7.3 Comments Actions

권장 액션:

- `createComment`
- `updateComment`
- `deleteComment`

설계 원칙:

- 로그인 사용자는 어떤 Task에도 댓글 작성 가능
- 수정/삭제는 작성자만 허용
- 삭제 후에는 상세 페이지 revalidate

## 8. 권한 유틸 설계

반복 로직을 줄이기 위해 권한 관련 함수를 별도 분리한다.

`src/features/tasks/permissions.ts`

- `isTaskCreator(task, userId)`
- `isTaskAssignee(task, userId)`
- `canEditTask(task, userId)`
- `canDeleteTask(task, userId)`
- `canChangeTaskStatus(task, userId)`

`src/features/comments/permissions.ts`

- `canEditComment(comment, userId)`
- `canDeleteComment(comment, userId)`

권한 로직을 컴포넌트에 직접 흩뿌리지 않는 것이 중요하다.

## 9. 검증 설계

### 9.1 Tasks Validation

`src/features/tasks/validation.ts`

필요 스키마:

- `createTaskSchema`
- `updateTaskSchema`
- `taskListFilterSchema`
- `changeTaskStatusSchema`

검증 규칙:

- `title`: 공백 제외 최소 1자
- `description`: 공백 제외 최소 1자
- `status`: enum 값만 허용
- `assigneeIds`: 배열, 각 값은 문자열 ID

### 9.2 Comments Validation

`src/features/comments/validation.ts`

필요 스키마:

- `createCommentSchema`
- `updateCommentSchema`

검증 규칙:

- `content`: 공백 제외 최소 1자

## 10. UI 설계

### 10.1 Task 목록

권장 구성:

- 상단 제목과 `새 Task` 버튼
- 검색 입력
- 상태 필터
- 스코프 필터
- 정렬 드롭다운
- Task 카드/테이블 목록

목록 아이템에 보여줄 최소 정보:

- 제목
- 상태 배지
- 등록자
- 담당자 수 또는 이름 목록
- 생성일/수정일

### 10.2 Task 상세

권장 구성:

- 제목과 상태 배지
- 설명
- 메타 정보: 등록자, 담당자, 생성일, 수정일
- 권한 있는 경우 수정/삭제/상태 변경 UI
- 하단 Comment 섹션

### 10.3 Task 폼

현재 프로젝트 UI 프리미티브를 유지한다.

- `Input`
- `Label`
- `FieldError`
- `Button`

담당자 다중 선택은 1차에서 단순하게 아래 둘 중 하나를 권장한다.

1. 기본 `<select multiple>`
2. 체크박스 목록

1차 구현 안정성 기준으로는 체크박스 목록이 더 단순하다.

### 10.4 Comments

상세 하단에 아래 순서로 배치한다.

- Comment 작성 폼
- 최신순 또는 오래된순 리스트
- 본문
- 작성자
- 작성 시각
- 작성자 본인일 경우 수정/삭제 버튼

## 11. 테스트 전략

### 11.1 단위 테스트

우선순위가 높은 테스트:

- `tasks/validation.test.ts`
- `comments/validation.test.ts`
- `tasks/permissions.test.ts`
- `comments/permissions.test.ts`

핵심 검증 포인트:

- 빈 제목/설명 거부
- 잘못된 상태값 거부
- 댓글 빈 본문 거부
- 등록자/담당자 권한 판단
- 댓글 작성자 권한 판단

### 11.2 통합 검증

최소 수동 검증 시나리오:

1. 로그인 후 `/tasks` 접근 가능
2. 비로그인 시 `/tasks` 접근 차단
3. Task 생성 후 목록/상세 반영
4. 등록자 아닌 일반 사용자는 수정/삭제 불가
5. 담당자는 상태 변경 가능
6. Comment 작성자는 수정/삭제 가능
7. 검색/필터/정렬 조합 동작

## 12. 구현 순서

### Phase 1. 데이터 기반 만들기

1. Prisma 스키마에 `Task`, `Comment`, `TaskStatus` 추가
2. `User` 관계 필드 추가
3. Prisma 클라이언트 갱신
4. 시드 데이터 확장 여부 결정

### Phase 2. 도메인 로직 만들기

1. `tasks/constants.ts`로 상태 표시값 정의
2. `tasks/validation.ts`, `comments/validation.ts`
3. `tasks/permissions.ts`, `comments/permissions.ts`
4. `tasks/queries.ts`
5. `tasks/actions.ts`
6. `comments/actions.ts`

### Phase 3. 화면 붙이기

1. `/tasks` 목록 페이지
2. `/tasks/new` 생성 페이지
3. `/tasks/[taskId]` 상세 페이지
4. `/tasks/[taskId]/edit` 수정 페이지
5. 보호 레이아웃 네비게이션 갱신

### Phase 4. 검증 마무리

1. validation/permission 테스트 추가
2. 수동 시나리오 검증
3. 빈 상태 및 권한 예외 문구 다듬기

## 13. 의존 관계

1. 스키마 작업이 끝나야 queries/actions 작업이 가능하다.
2. validation과 permissions는 actions보다 먼저 만드는 것이 안전하다.
3. 상세 페이지는 `getTaskById`와 comment 액션이 준비된 뒤 붙이는 편이 낫다.
4. 정렬/필터 UI는 목록 쿼리 시그니처가 정해진 뒤 구현해야 한다.

## 14. 권장 첫 구현 청크

가장 안전한 첫 PR 또는 첫 작업 묶음은 아래다.

1. Prisma 스키마 추가
2. `tasks/comments` validation 추가
3. `tasks/comments` permissions 추가
4. `tasks/comments` 기본 queries/actions 추가

이렇게 하면 UI 작업 전에 도메인 핵심이 안정된다.

## 15. 리스크

1. 다중 담당자 UI를 복잡하게 시작하면 폼 구현 비용이 커진다.
2. 검색/필터/정렬을 URL 쿼리와 동기화하지 않으면 목록 상태 유지가 불편해질 수 있다.
3. 삭제 권한과 댓글 권한을 UI에만 두면 서버 우회 요청을 막지 못한다.
4. Prisma 다대다 관계 설계를 성급히 바꾸면 이후 쿼리 코드가 커질 수 있다.

## 16. 추천 결정

구현 착수 시 아래 선택을 권장한다.

1. 상태 저장값은 영어 enum, 표시만 한국어
2. 담당자 선택 UI는 1차에서 체크박스 목록
3. 목록 상태는 URL search params 기반
4. Comment 목록은 기본 최신 수정순이 아니라 생성순 유지
5. 상세 페이지에서 상태 변경은 별도 버튼보다 수정 폼 안에서 함께 처리

## 17. 완료 정의

아래가 모두 충족되면 1차 구현 완료로 본다.

1. PRD의 13개 수용 기준을 모두 충족한다.
2. 로그인한 사용자가 Task/Comment 전체 흐름을 끝까지 수행할 수 있다.
3. 권한 없는 수정/삭제/상태 변경이 서버 기준으로 거부된다.
4. 최소 validation/permissions 테스트가 통과한다.
5. 목록 검색/필터/정렬이 실제 UI에서 확인된다.
