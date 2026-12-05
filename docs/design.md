# Core System Design Document

## 1. User Stories

1. As a guest, I want to view available communities so that I can discover groups that interest me.
2. As a guest, I want to search communities by name so that I can quickly find a specific community.
3. As a registered user, I want to join a community so that I can participate in its activities.
4. As a registered user, I want to view community details so that I can understand its purpose.
5. As a community administrator, I want to create communities so that people can connect around shared interests.
6. As a platform administrator, I want to manage communities so that the platform remains organized and safe.

## 2. Roles

### Platform-Level Roles

- Guest: Can browse and search publicly available communities.
- Registered User: Can access their account and participate in communities.
- Platform Administrator: Manages the platform, users, and community administration.

### Community-Level Roles

- Community Member: Participates in community activities and discussions.
- Community Moderator: Helps manage discussions and enforce community guidelines.
- Community Owner: Creates and manages a community, including assigning moderators.

## 3. Entities

### User
- id: Unique user identifier.
- name: User's full name.
- email: User's email address.
- password: Hashed password.
- role: User's platform-level role.
- createdAt: Account creation date.

### Community
- id: Unique community identifier.
- name: Community name.
- description: Description of the community.
- type: Community category or type.
- createdAt: Community creation date.

### Membership
- id: Unique membership identifier.
- userId: Reference to the user.
- communityId: Reference to the community.
- role: Member's role in the community.
- joinedAt: Membership creation date.

### Post
- id: Unique post identifier.
- userId: Reference to the author.
- communityId: Reference to the community.
- content: Post content.
- createdAt: Post creation date.

### Comment
- id: Unique comment identifier.
- postId: Reference to the post.
- userId: Reference to the author.
- content: Comment content.
- createdAt: Comment creation date.

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Retrieve a community by ID |
| POST | /api/communities | Create a new community |

### API Response Expectations

- GET /api/communities returns a list of communities.
- Search uses an optional search query parameter and matches community names.
- GET /api/communities/:id returns the requested community or HTTP 404 if it does not exist.
- POST /api/communities creates a community and returns HTTP 201 with the created community.
- Invalid input should return an appropriate HTTP 400 response.