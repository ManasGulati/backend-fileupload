# FileUpload API: Cloud & Local File Storage with Node.js

> A production-ready REST API for uploading, validating, and storing images and videos, backed by Cloudinary and MongoDB.

---

## Table of Contents

- [Overview](#overview)
- [Tools and Technologies](#tools-and-technologies)
- [Project Structure](#project-structure)
- [Methods](#methods)
- [Key Insights](#key-insights)
- [Output](#output)
- [How to Run This Project](#how-to-run-this-project)
- [Result and Conclusion](#result-and-conclusion)
- [Future Work](#future-work)
- [Author and Contact](#author-and-contact)

---

## Overview

FileUpload API is a **Node.js + Express** backend service that handles multipart file uploads across four distinct strategies, cloud image storage, cloud video storage, compressed image upload, and local disk persistence. Files are validated by type before upload, metadata is recorded in MongoDB, and all cloud operations are delegated to Cloudinary for scalable, CDN-backed delivery.

Built with a clean **MVC architecture**: routes, controllers, models, and config are fully separated, making every layer independently testable and easy to extend.

---

## Tools and Technologies

| Technology | Purpose |
|---|---|
| **Node.js + Express 5** | HTTP server, routing, middleware pipeline |
| **Cloudinary SDK v2** | Cloud image/video upload, folder organization, quality compression |
| **MongoDB + Mongoose** | File metadata persistence: name, tags, email, secure URL |
| **express-fileupload** | Multipart form-data parsing with temp-file buffering |
| **bcrypt + jsonwebtoken** | Password hashing and JWT scaffolding, ready for auth layer |
| **dotenv** | Environment-based config, zero secrets in source code |
| **nodemon** | Dev-mode hot reload |

> **Design Decision:** `express-fileupload` with `useTempFiles: true` avoids loading binary blobs into memory, files stream to `/tmp/` and Cloudinary reads directly from there. Right-sized for scale without adding a message queue.

---

## Project Structure

```
├── index.js              # Express app entry: middleware, CORS, server bootstrap
├── config/
│   ├── db.js             # Mongoose connection with error handling and process exit
│   └── cloudinary.js     # Cloudinary SDK init from env vars
├── controllers/
│   └── uploadC.js        # All upload handlers: image, video, reduced image, local
├── models/
│   └── fileUpload.js     # Mongoose schema: name, tags, email, url
├── routes/
│   └── route.js          # POST /image  /video  /reduceimage  /local
├── package.json
└── .env                  # Environment config (not committed, template provided)
```

**Architecture pattern:** Each route maps to a dedicated async controller. Controllers validate, upload, persist, and respond, no business logic leaks into routes or models. Config modules are initialised once at startup and imported where needed.

---

## Methods

**File Type Validation**

Before any network call, controllers check the file extension against an allowed list (`jpg/jpeg/png` for images, `mp4/mov` for video) and return a `400` early if unsupported, keeping Cloudinary calls clean and quota-safe.

**Cloudinary Upload with Optional Compression**

A shared `upload()` utility wraps `cloud.uploader.upload()`. The `/reduceimage` route passes `quality: 40` into the options object, same code path, one extra parameter, demonstrating open/closed design without duplicated logic.

**MongoDB Metadata Persistence**

After a successful Cloudinary upload, the `secure_url` is stored alongside `name`, `tags`, and `email` in MongoDB. This decouples the cloud asset from application data and enables future querying, tagging, and retrieval without re-hitting Cloudinary.

**CORS Middleware**

Manual CORS headers are set on every response (`Access-Control-Allow-Origin: *`, preflight `OPTIONS` handled), making this API immediately consumable by any frontend, React, mobile, or Postman, without proxy configuration.

**Environment-Driven Config**

All sensitive values: DB URI, Cloudinary credentials, port, live in `.env` and are never hardcoded. The config modules consume `process.env` and are initialised at startup, following the twelve-factor app principle.

---

## Key Insights

- **Single upload utility, four strategies:** One `upload()` function handles all Cloudinary operations: image, video, and reduced quality, by varying the options object. DRY without over-abstraction.
- **Temp-file streaming keeps memory flat:** `useTempFiles: true` means no matter how large the file, the server memory footprint stays constant, files live on disk until Cloudinary pulls them.
- **MVC discipline at every layer:** Routes know nothing about DB or cloud. Controllers know nothing about each other. Config modules are imported, not duplicated. This is backend architecture that scales with team size.
- **Auth-ready by design:** `bcrypt` and `jsonwebtoken` are already in the dependency tree, adding protected routes is a middleware function away, not a refactor.

---

## Output

| Endpoint | Method | Description |
|---|---|---|
| `/image` | POST | Upload image (jpg/jpeg/png)-> Cloudinary -> MongoDB |
| `/video` | POST | Upload video (mp4/mov) -> Cloudinary ->  MongoDB |
| `/reduceimage` | POST | Upload image with 40% quality compression -> Cloudinary -> MongoDB |
| `/local` | POST | Save file to local `/controllers/files/` with timestamp filename |

All endpoints return a JSON response with `success`, `data`, and `message` fields, consistent shape across all routes.

---

## How to Run This Project

**Prerequisites:** Node.js (v18+), MongoDB running locally or a MongoDB Atlas URI, a Cloudinary account.

**Step 1: Clone the repository**
```bash
git clone https://github.com/ManasGulati/<repo-name>.git
cd <repo-name>
```

**Step 2: Install dependencies**
```bash
npm install
```

**Step 3: Configure environment variables**

Create a `.env` file in the root (see `.env` template already included):
```
PORT=3000
DB=mongodb://127.0.0.1:27017/fileUpload
name=your_cloudinary_cloud_name
ckey=your_cloudinary_api_key
csecret=your_cloudinary_api_secret
```

**Step 4: Start the server**
```bash
# Development (hot reload)
npm run dev

# Production
npm start
```

Server runs at `http://localhost:3000`.

**Step 5: Test an endpoint (example with curl)**
```bash
curl -X POST http://localhost:3000/image \
  -F "img=@/path/to/image.jpg" \
  -F "name=TestImage" \
  -F "email=test@example.com" \
  -F "tags=nature"
```

---

## Result and Conclusion

FileUpload API demonstrates backend fundamentals applied with production habits, environment-based config, early validation, separated concerns, and consistent API contracts. The codebase is deliberately lean: no unnecessary abstraction, no library bloat, just clean async Express handling real cloud infrastructure.

**Key achievements:**
- ✅ Four upload strategies from a single shared utility function
- ✅ File type validation before any cloud or DB operation
- ✅ Cloudinary quality compression on a dedicated route with zero code duplication
- ✅ Mongoose schema persisting cloud URLs with associated metadata
- ✅ Full CORS support — API consumable by any frontend out of the box
- ✅ Auth scaffolding (bcrypt + JWT) ready to layer in without refactoring

---

## Future Work

- [ ] Add **JWT authentication middleware** to protect upload routes
- [ ] Implement **file size limits** and rejection for oversized uploads
- [ ] Add **GET endpoints** for querying stored files by tag or email
- [ ] Integrate **Multer** as an alternative parser for streaming large uploads
- [ ] Write **Jest integration tests** for each controller with mocked Cloudinary
- [ ] Deploy to **Railway or Render** with MongoDB Atlas and Cloudinary in production

---

## Author and Contact

**Developed by:** Manas Gulati

- **GitHub:** [github.com/ManasGulati](https://github.com/ManasGulati)
- **LinkedIn:** [linkedin.com/in/manasgulatiryu](https://linkedin.com/in/manasgulatiryu)
- **Email:** manasgulati222@gmail.com

---

> Built with Node.js, Express 5, Cloudinary SDK v2, MongoDB, and Mongoose.
