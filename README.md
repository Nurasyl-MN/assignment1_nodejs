# Assignment 1 — Server-Side Programming Fundamentals with Node.js

- Full name: Mazhit Nurasyl
- Group: SE-2535
- Last digit of student ID / variant: 6
- Resource: courses

## About the project

This API manages courses. It uses Node.js built-in modules, without Express.
The assigned variant is 6, based on the last digit of the student ID.

Required course fields: title (string) and level (beginner, intermediate or advanced).
Optional fields: instructor (string) and credits (integer from 1 to 10).
The server adds id, createdAt and updatedAt automatically.

## Run

Requires Node.js LTS 22 or newer.

```powershell
npm install
npm start
# Or for automatic restart: npm run dev
```

Default URL: http://localhost:3000. To change the port: `$env:PORT = "4000"; npm start`.

## Endpoints

Examples are for Windows PowerShell. Replace RECORD_ID with the ID returned by POST.

| Method | Path | Action | curl example |
|---|---|---|---|
| GET | `/` | API info | `curl.exe http://localhost:3000/` |
| GET | `/api/courses` | List records | `curl.exe http://localhost:3000/api/courses` |
| GET | `/api/courses?level=value` | Filter records | `curl.exe "http://localhost:3000/api/courses?level=beginner"` |
| GET | `/api/courses/:id` | Get one | `curl.exe http://localhost:3000/api/courses/6c07c131-6dca-42fe-b3a7-cdccd634a0d6` |
| POST | `/api/courses` | Create | `curl.exe --% -X POST http://localhost:3000/api/courses -H "Content-Type: application/json" -d "{\"title\":\"JavaScript Basics\",\"instructor\":\"A. Lee\",\"level\":\"beginner\",\"credits\":5}"` |
| PUT | `/api/courses/:id` | Replace | `curl.exe --% -X PUT http://localhost:3000/api/courses/RECORD_ID -H "Content-Type: application/json" -d "{\"title\":\"JavaScript Basics (updated)\",\"level\":\"beginner\"}"` |
| PATCH | `/api/courses/:id` | Update | `curl.exe --% -X PATCH http://localhost:3000/api/courses/RECORD_ID -H "Content-Type: application/json" -d "{\"title\":\"JavaScript Basics (updated)\"}"` |
| DELETE | `/api/courses/:id` | Delete | `curl.exe -X DELETE http://localhost:3000/api/courses/RECORD_ID` |

## Postman

1. Start the server with `npm start`.
2. Import `postman/assignment1.postman_collection.json`.
3. Run the collection in order. Create saves a temporary record ID; Delete removes it, leaving the seed records unchanged.
4. Review the four error tests and response statuses.

## Modules

- server.js: HTTP server, logging, unexpected errors.
- router.js: parses URLs and matches method and path.
- handlers.js: CRUD and filtering.
- storage.js: async JSON file storage.
- validate.js: allowed fields and validation.
- utils.js: JSON response and body parsing.
- config.js: student information and variant.

## How the code works

1. server.js starts an HTTP server and logs requests when the response finishes.
2. router.js looks at the URL and HTTP method and selects the right handler.
3. handlers.js reads or changes the course array.
4. validate.js checks the request data and returns all validation errors.
5. storage.js reads and writes courses.json using async/await. A small queue prevents simultaneous requests from overwriting the same file.
6. utils.js reads the request stream and sends JSON responses.

PUT replaces the course fields; PATCH changes only the fields sent. Neither allows the client to set the ID or creation timestamp.

## AI usage statement

To explain Node.js built-in modules and verify REST API best practices (status codes, headers, and error response formats).

To help review the code structure and proofread the README.md file.
The implementation, routing logic, validation rules, and Postman collection were written and tested independently.
