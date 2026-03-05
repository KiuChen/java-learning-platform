# Data Model: Java & Full-Stack Learning Platform

**Date**: 2026-03-05
**Feature**: 001-java-learning-platform

## Entities

### Question

Represents an interview question in the question bank.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | UUID | Yes | Unique identifier |
| category | string | Yes | Technical category (Java Core, Spring, Database, etc.) |
| difficulty | enum | Yes | easy, medium, hard |
| question | string | Yes | The question text |
| answer | string | Yes | The answer/explanation |
| options | string[] | No | Multiple choice options (if applicable) |
| tags | string[] | No | Additional tags for filtering |
| createdAt | timestamp | Yes | Creation timestamp |
| updatedAt | timestamp | Yes | Last update timestamp |

**Relationships**: Can be associated with Topics

---

### Note

Represents a user's personal learning note.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | UUID | Yes | Unique identifier |
| title | string | Yes | Note title |
| content | string | Yes | Note content (markdown supported) |
| tags | string[] | No | Categorization tags |
| topicId | UUID | No | Associated topic |
| isFavorite | boolean | No | Marked as favorite |
| createdAt | timestamp | Yes | Creation timestamp |
| updatedAt | timestamp | Yes | Last update timestamp |

**Relationships**: Can be associated with one Topic

---

### Quiz

Represents a quiz session.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | UUID | Yes | Unique identifier |
| title | string | Yes | Quiz title |
| description | string | No | Quiz description |
| questionIds | UUID[] | Yes | Questions included in quiz |
| category | string | No | Filter by category |
| difficulty | enum | No | Filter by difficulty |
| createdAt | timestamp | Yes | Creation timestamp |

**Relationships**: Has many Questions, produces QuizResults

---

### QuizResult

Represents the outcome of a quiz attempt.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | UUID | Yes | Unique identifier |
| quizId | UUID | Yes | The quiz taken |
| answers | Answer[] | Yes | User's answers |
| score | number | Yes | Number of correct answers |
| totalQuestions | number | Yes | Total questions in quiz |
| completedAt | Completion timestamp |
| timeSpent | number | No | timestamp | Yes | Time spent in seconds |

**Relationships**: Belongs to one Quiz

---

### Topic

Represents a technical topic for organizing knowledge.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | UUID | Yes | Unique identifier |
| name | string | Yes | Topic name |
| description | string | No | Topic description |
| order | number | No | Display order |
| icon | string | No | Icon identifier |
| color | string | No | Theme color |
| createdAt | timestamp | Yes | Creation timestamp |
| updatedAt | timestamp | Yes | Last update timestamp |

**Relationships**: Has many Questions, has many Notes

---

### UserProgress

Tracks user's learning statistics.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | UUID | Yes | Unique identifier |
| questionsViewed | number | Yes | Total questions viewed |
| notesCreated | number | Yes | Total notes created |
| quizzesTaken | number | Yes | Total quizzes completed |
| correctAnswers | number | Yes | Total correct quiz answers |
| totalAnswers | number | Yes | Total quiz answers given |
| streak | number | Yes | Current learning streak (days) |
| lastActiveDate | date | Yes | Last active date |
| goals | Goal[] | No | Learning goals |
| createdAt | timestamp | Yes | Creation timestamp |
| updatedAt | timestamp | Yes | Last update timestamp |

---

## State Transitions

### Quiz Flow

```
Draft → InProgress → Completed
```

- **Draft**: Quiz created, not started
- **InProgress**: User is answering questions
- **Completed**: All questions answered, results saved

### Note Flow

```
Draft → Published → Archived
```

- **Draft**: Note being created
- **Published**: Note is visible in list
- **Archived**: Note is hidden but can be restored

## Validation Rules

1. Question: category must be non-empty, difficulty must be valid enum
2. Note: title must be 1-200 characters, content must be non-empty
3. Quiz: must have at least 1 question
4. Topic: name must be unique, 1-100 characters

## Indexes (Dexie.js)

- Questions: category, difficulty, createdAt
- Notes: title (full-text), tags, topicId, createdAt
- QuizResults: quizId, completedAt
- Topics: order, name
