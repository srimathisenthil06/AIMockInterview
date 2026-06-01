# InterviewAI Backend

Production-ready REST API for the InterviewAI – AI Mock Interview Platform.

## Tech Stack

- Node.js + Express.js
- MongoDB (local via MongoDB Compass)
- Mongoose ODM
- JWT Authentication
- bcryptjs password hashing
- Multer file uploads
- express-validator

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB running locally on port 27017

### Installation

```bash
cd backend
npm install
npm run dev
```

The server starts at `http://localhost:5000`.

---

## Environment Variables

Create a `.env` file in the `backend/` root:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/interview_ai
JWT_SECRET=interviewai_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

---

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register user |
| POST | /api/auth/login | Public | Login user |
| GET | /api/auth/me | Private | Get current user |

### Users
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| PUT | /api/users/profile | Private | Update profile |
| PUT | /api/users/change-password | Private | Change password |

### Resume
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/resume/upload | Private | Upload resume (multipart/form-data, field: `resume`) |
| GET | /api/resume/:userId | Private | Get resume by user |

### Interviews
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/interviews/create | Private | Create interview |
| GET | /api/interviews/user/:userId | Private | Get user interviews |
| GET | /api/interviews/:id | Private | Get interview by ID |
| PUT | /api/interviews/start/:id | Private | Start interview |
| PUT | /api/interviews/complete/:id | Private | Complete interview |
| DELETE | /api/interviews/:id | Private | Delete interview |

### Questions
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/questions/add | Private | Add question |
| GET | /api/questions/interview/:interviewId | Private | Get questions |
| PUT | /api/questions/:id | Private | Update question |

### Evaluation
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/evaluation/generate | Private | Generate AI evaluation |
| GET | /api/evaluation/:interviewId | Private | Get evaluation |

### Analytics
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/analytics/dashboard | Private | Dashboard stats |

### Admin (Admin role required)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/admin/users | Admin | Get all users |
| GET | /api/admin/interviews | Admin | Get all interviews |
| DELETE | /api/admin/user/:id | Admin | Delete user |
| DELETE | /api/admin/interview/:id | Admin | Delete interview |

---

## API Response Format

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error message"
}
```

---

## Folder Structure

```
backend/
├── src/
│   ├── config/         # DB connection
│   ├── controllers/    # Route handlers
│   ├── middleware/     # Auth, admin, error, upload
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routers
│   ├── services/       # AI evaluation service
│   ├── utils/          # Token generator, API response helpers
│   ├── validations/    # express-validator rules
│   ├── uploads/        # Uploaded resume files
│   ├── app.js          # Express app setup
│   └── server.js       # Entry point
├── .env
├── .gitignore
├── package.json
└── README.md
```
