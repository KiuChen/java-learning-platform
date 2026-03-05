# Tasks: Java & Full-Stack Learning Platform

**Input**: Design documents from `/specs/001-java-learning-platform/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Initialize React + Vite + TypeScript project with npm create vite
- [X] T002 Install dependencies: react, react-dom, react-router-dom, dexie, dexie-react-hooks, uuid
- [X] T003 Install dev dependencies: vitest, @testing-library/react, @types/react, @types/uuid
- [X] T004 Configure Vite with proper dev server settings (port 5173)
- [X] T005 Configure TypeScript tsconfig.json with strict mode
- [X] T006 [P] Create project folder structure: components, pages, services, stores, hooks, utils, types, data

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T007 Create TypeScript type definitions in src/types/index.ts (Question, Note, Quiz, QuizResult, Topic, UserProgress)
- [X] T008 [P] Setup Dexie.js database configuration in src/services/db.ts with all tables
- [X] T009 [P] Create seed data in src/data/seedQuestions.ts with sample interview questions
- [X] T010 Initialize database with seed data on first load
- [X] T011 Setup React Router in src/App.tsx with all routes (questions, notes, quiz, progress, topics)
- [X] T012 Create base layout component in src/components/Layout.tsx with navigation
- [X] T013 Create global styles in src/index.css with CSS variables for theming

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Browse and Study Interview Questions (Priority: P1) 🎯 MVP

**Goal**: Users can browse categorized interview questions, view answers, and filter by category/difficulty

**Independent Test**: Can be fully tested by displaying a categorized list of questions and allowing users to view individual question details without requiring any other features.

### Implementation for User Story 1

- [X] T014 [P] [US1] Create QuestionService in src/services/questionService.ts (getAll, getById, getByCategory, getByDifficulty)
- [X] T015 [P] [US1] Create QuestionCard component in src/components/QuestionCard.tsx
- [X] T016 [P] [US1] Create QuestionFilter component in src/components/QuestionFilter.tsx (category, difficulty dropdowns)
- [X] T017 [US1] Create QuestionsPage in src/pages/QuestionsPage.tsx (list view with filters)
- [X] T018 [US1] Create QuestionDetailPage in src/pages/QuestionDetailPage.tsx (single question with reveal answer)
- [X] T019 [US1] Add category list to QuestionsPage with question counts

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Record Personal Notes and Knowledge (Priority: P1)

**Goal**: Users can create, read, update, delete notes with tags

**Independent Test**: Can be fully tested by creating a note, viewing it, editing it, and deleting it without requiring any other features.

### Implementation for User Story 2

- [X] T020 [P] [US2] Create NoteService in src/services/noteService.ts (CRUD operations, search, getByTags)
- [X] T021 [P] [US2] Create NoteCard component in src/components/NoteCard.tsx
- [X] T022 [US2] Create NoteEditor component in src/components/NoteEditor.tsx (title, content, tags)
- [X] T023 [US2] Create NotesPage in src/pages/NotesPage.tsx (list view with search)
- [X] T024 [US2] Create NoteDetailPage in src/pages/NoteDetailPage.tsx (view/edit single note)
- [X] T025 [US2] Add tag filtering to NotesPage
- [X] T026 [US2] Implement search functionality by title and content

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Take Interactive Quizzes (Priority: P2)

**Goal**: Users can take quizzes, receive immediate feedback, and see results

**Independent Test**: Can be fully tested by presenting a quiz, collecting answers, showing results without requiring any other features.

### Implementation for User Story 3

- [X] T027 [P] [US3] Create QuizService in src/services/quizService.ts (createQuiz, submitAnswer, calculateScore)
- [X] T028 [P] [US3] Create QuizResultService in src/services/quizResultService.ts (save, getHistory)
- [X] T029 [US3] Create QuizSetupPage in src/pages/QuizSetupPage.tsx (select category, difficulty, question count)
- [X] T030 [US3] Create QuizSessionPage in src/pages/QuizSessionPage.tsx (answer questions, show feedback)
- [X] T031 [US3] Create QuizResultPage in src/pages/QuizResultPage.tsx (show score, breakdown by topic)
- [X] T032 [US3] Create QuizHistoryPage in src/pages/QuizHistoryPage.tsx (past quiz attempts)

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently

---

## Phase 6: User Story 4 - Track Learning Progress (Priority: P2)

**Goal**: Users can view learning statistics, set goals, track streaks

**Independent Test**: Can be fully tested by displaying progress metrics based on user activity without requiring any other features.

### Implementation for User Story 4

- [X] T033 [P] [US4] Create ProgressService in src/services/progressService.ts (updateStats, getStats, calculateStreak)
- [X] T034 [P] [US4] Create ProgressStats component in src/components/ProgressStats.tsx
- [X] T035 [US4] Create ProgressPage in src/pages/ProgressPage.tsx (dashboard with charts)
- [X] T036 [US4] Add streak tracking with lastActiveDate
- [X] T037 [US4] Create GoalSetting component in src/components/GoalSetting.tsx

**Checkpoint**: At this point, User Stories 1-4 should all work independently

---

## Phase 7: User Story 5 - Organize Knowledge by Topics (Priority: P3)

**Goal**: Users can create topics and associate questions/notes with them

**Independent Test**: Can be fully tested by creating topic categories and associating notes/questions with them without requiring any other features.

### Implementation for User Story 5

- [X] T038 [P] [US5] Create TopicService in src/services/topicService.ts (CRUD operations)
- [X] T039 [P] [US5] Create TopicCard component in src/components/TopicCard.tsx
- [X] T040 [US5] Create TopicsPage in src/pages/TopicsPage.tsx (list/create topics)
- [X] T041 [US5] Create TopicDetailPage in src/pages/TopicDetailPage.tsx (view topic with associated items)
- [X] T042 [US5] Add ability to associate questions with topics
- [X] T043 [US5] Add ability to associate notes with topics

**Checkpoint**: All user stories should now be independently functional

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T044 [P] Add responsive design for mobile devices
- [ ] T045 [P] Add loading states and skeleton screens
- [ ] T046 Add empty state components for all lists
- [ ] T047 Implement data export/import functionality
- [ ] T048 Add keyboard navigation support
- [ ] T049 Performance optimization: implement virtualization for long lists

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 5 (P3)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within Each User Story

- Services before UI components
- Components before pages
- Core implementation before polish
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- All user story tasks marked [P] can run in parallel within their phase
- Once Foundational phase completes, all user stories can start in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all service work for User Story 1 together:
Task: "Create QuestionService in src/services/questionService.ts"
Task: "Create TypeScript types in src/types/index.ts"

# Launch all components for User Story 1 together:
Task: "Create QuestionCard component in src/components/QuestionCard.tsx"
Task: "Create QuestionFilter component in src/components/QuestionFilter.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (Questions)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Questions)
   - Developer B: User Story 2 (Notes)
   - Developer C: User Story 3 (Quizzes)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
