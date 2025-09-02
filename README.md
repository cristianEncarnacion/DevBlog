# DevBlog

DevBlog is a platform for developers to share news, resources, tutorials, and the latest in tech. You can publish articles, manage users, receive notifications, and much more.

## Project Structure

```
/devblog
├── backend/   # REST API with Node.js and Express
├── frontend/  # Web app with Next.js and React
```

---

## Backend

- **Stack:** Node.js, Express, MySQL
- **Main folders:**
  - `controller/` - Business logic and endpoints
  - `models/` - Data models
  - `routes/` - API routes
  - `middleware/` - Middlewares (auth, etc)
  - `config/` - External service configs (e.g. Cloudinary)
  - `utils/` - Utilities (bcrypt, JWT)
  - `uploads/` - Uploaded images
- **Main file:** `index.js`
- **Environment variables:** `.env` (do not commit to repo)

### Useful commands
```bash
npm install
npm start
```

---

## Frontend

- **Stack:** Next.js, React, TypeScript, TailwindCSS
- **Main folders:**
  - `src/app/` - Pages and routes
  - `src/components/` - Reusable components
  - `src/context/` - Global contexts
  - `src/hooks/` - Custom hooks
  - `src/service/` - API service functions
  - `src/types/` - TypeScript types and interfaces
  - `public/` - Static images and assets
- **Environment variables:** `.env` (do not commit to repo)

### Useful commands
```bash
npm install
npm run dev
```

---

## Installation & Usage

1. Clone the repository:
   ```bash
   git clone https://github.com/cristianEncarnacion/devblog.git
   cd devblog
   ```
2. Set up environment variables in `backend/.env` and `frontend/.env`.
3. Install dependencies in both projects:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
4. Start the backend:
   ```bash
   cd backend
   npm start
   ```
5. Start the frontend:
   ```bash
   cd ../frontend
   npm run dev
   ```
6. Access the app at [http://localhost:3000](http://localhost:3000)

---

## Main Features

- User authentication
- Post creation and editing
- Comments and likes
- Real-time notifications
- User dashboard
- Image uploads (Cloudinary)
- Responsive and modern UI

---

## Recommendations

- Do not commit `.env` files, `node_modules/`, `.next/`, or `uploads/` folders to the repository.
- Use `.gitignore` to keep your repo clean.
- Document your endpoints and components for easier maintenance.

---

## Author

Developed by [Cristian Encarnación](https://cristianencarnacion.netlify.app/)

---

## License

This project is licensed under the ISC License.
