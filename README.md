# PRODIGY_BD_02

## Task 02 – Persistent Storage with Database Integration

### Project Description

This project extends a basic REST API with MySQL database integration for persistent user data storage. It is developed as part of the Prodigy InfoTech Backend Web Development Internship.

### Technologies Used

- Node.js
- Express.js
- MySQL
- Prisma ORM
- dotenv
- Postman
- Git and GitHub
- Visual Studio Code

### Features

- Create, read, update and delete users.
- Persistent data storage using MySQL.
- Automatic UUID generation.
- Database migrations using Prisma ORM.
- Database connection pooling.
- Environment-based database configuration.
- Input validation and error handling.
- Duplicate email prevention.
- Restricted database user permissions.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Server status |
| POST | /users | Create a user |
| GET | /users | Retrieve all users |
| GET | /users/:id | Retrieve a specific user |
| PUT | /users/:id | Update a user |
| DELETE | /users/:id | Delete a user |

### Database Schema

| Field | Data Type | Constraint |
|---|---|---|
| id | String | UUID, Primary Key |
| name | String | Required |
| email | String | Unique, Required |
| age | Integer | Required |

### Installation and Setup

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Create a MySQL database named `user_management`.
4. Copy `.env.example` to `.env`.
5. Configure the database credentials.
6. Apply migrations using `npx prisma migrate deploy` with a database account that has migration permissions.
7. Generate the Prisma Client using `npx prisma generate`.
8. Configure the restricted runtime database account in `.env`.
9. Start the server using `node server.js`.

### Server URL

`http://localhost:3000`

### Connection Pooling

Prisma connection pooling is configured with a maximum of five connections and a pool timeout of ten seconds.

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | User created |
| 400 | Invalid input |
| 404 | User or route not found |
| 409 | Duplicate email |
| 500 | Internal server error |

### Security

Database credentials are stored in environment variables. The `.env` file is excluded from version control. The application uses a restricted MySQL account for CRUD operations.

### Conclusion

This project demonstrates REST API development with relational database integration, persistent storage, database migrations, connection pooling and error handling.

### Author

Jeevarathinam P

Backend Web Development Intern

Prodigy InfoTech