# ERD

```mermaid
erDiagram
  USERS ||--|| SETTINGS : has
  USERS ||--o{ CALCULATIONS : creates

  USERS {
    integer id PK
    text username UK
    text created_at
  }

  SETTINGS {
    integer id PK
    integer user_id FK
    text theme
    integer decimal_places
    text created_at
    text updated_at
  }

  CALCULATIONS {
    integer id PK
    integer user_id FK
    text expression
    text result
    text status
    text error_message
    text created_at
  }
```
