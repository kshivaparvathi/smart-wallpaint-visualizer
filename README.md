# Smart Wall Paint Visualizer

Smart Wall Paint Visualizer is a full-stack web application developed as an internship project that allows users to upload room photographs, manually select wall areas, experiment with 100+ designer paint colours, adjust matte, glossy, or satin finishes, compare before/after results, and manage saved designs.

## Key Features

1. **User Authentication:** Secure JWT registration, login, bcrypt password hashing, and demo access.
2. **Room Image Upload:** Drag-and-drop or sample room photo upload with preview and validation.
3. **Wall Selection Studio:** HTML5 Canvas polygon and brush selection tools with undo/redo and multiple wall separation.
4. **Colour Studio:** Searchable library with 12+ categories, custom HEX color picker, and favorites collection.
5. **Paint Preview Studio:** Advanced canvas masking and blending modes (multiply, overlay, soft-light) for matte, glossy, and satin finishes with opacity adjustments.
6. **Project Management:** Save, reopen, duplicate, rename, delete, and download final room designs as high-res PNGs.
7. **Admin Dashboard:** System statistics, user management, and colour library administration.
8. **Documentation:** Built-in project report and technical documentation for evaluation.

## Technology Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Lucide Icons, HTML5 Canvas API.
- **Backend:** Node.js, Express.js, RESTful APIs, JWT Authentication, bcrypt, Multer.
- **Database:** MongoDB Atlas & Mongoose.

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env`:
   ```env
   PORT=3000
   MONGODB_URI="your_mongodb_atlas_connection_string"
   JWT_SECRET="your_jwt_secret_key"
   ```
3. Run development server:
   ```bash
   npm run dev
   ```

## GitHub Publication Instructions

```bash
git init
git add .
git commit -m "Initial Smart Wall Paint Visualizer implementation"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
