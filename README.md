# MAJOR-PROJECT
# 🌍 DestiNova – Travel Listing & Review Platform

DestiNova is a full-stack travel listing web application that allows users to explore different travel destinations, create their own property listings, share experiences, and write reviews.

The platform provides an interactive environment where users can discover places, view listing details, upload images, and manage their own listings. It is developed using Node.js, Express.js, MongoDB, EJS, and Bootstrap, following the MVC (Model-View-Controller) architectural pattern.

The main objective of DestiNova is to provide a simple and user-friendly platform for discovering and sharing travel destinations.

---

## 🚀 Features

### 1. User Authentication & Authorization
- User registration and login functionality.
- Secure password hashing.
- Session-based authentication.
- Login and logout functionality.
- Protected routes to prevent unauthorized access.
- User-specific listing management.

### 2. Listing Management (CRUD Operations)

Users can manage travel listings through complete CRUD functionality.

- **Create:** Add new travel listings with titles, descriptions, prices, locations, countries, and images.
- **Read:** Explore all available listings and view individual listing details.
- **Update:** Edit existing listings and update their information.
- **Delete:** Remove listings when they are no longer required.

### 3. Image Upload & Cloud Storage
- Image upload functionality for travel listings.
- Cloudinary integration for storing listing images.
- Image URLs and filenames managed through the application.
- Different images can be associated with different travel destinations.

### 4. Reviews & Ratings
- Users can submit reviews for travel listings.
- Add ratings and feedback based on their experiences.
- Display reviews on individual listing pages.
- Manage reviews through CRUD operations.
- Review authorization to ensure users can manage their own reviews.

### 5. Interactive Maps & Location
- Mapbox integration for displaying geographical locations.
- Geocoding functionality to convert location names into geographical coordinates.
- Store location data using GeoJSON Point geometry.
- Display listing locations on an interactive map.

### 6. Responsive User Interface
- Built using Bootstrap 5.
- Responsive navigation bar.
- Listing cards and detailed listing pages.
- Login and registration pages.
- User-friendly forms for creating and editing listings.
- Responsive layout for different screen sizes.

### 7. Additional Functionality
- Flash messages for success and error notifications.
- Form validation using Bootstrap validation classes.
- Server-side validation using Joi.
- Centralized error handling.
- Custom error classes and asynchronous error handling.
- Tax calculation toggle for displaying prices after taxes.
- Light and dark mode interface support.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| EJS | Dynamic server-side rendering |
| Bootstrap 5 | Frontend styling and responsive design |
| JavaScript | Application functionality |
| Cloudinary | Image storage and management |
| Mapbox | Maps and geocoding |
| Joi | Server-side data validation |
| Express-session | Session management |
| connect-mongo | MongoDB-based session storage |
| Git & GitHub | Version control and project hosting |

---

## 🏗️ Project Architecture

DestiNova follows the MVC (Model-View-Controller) architecture.

- **Models:** Define database schemas and relationships.
- **Views:** Handle the frontend using EJS templates.
- **Controllers:** Handle application logic and requests.
- **Routes:** Define application endpoints.
- **Middleware:** Handle authentication, validation, and error handling.

---

## 📂 Project Structure

```text
MAJOR-PROJECT/
│
├── controller/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── ExpressRouter/
│
├── ExpressSessions/
│
├── init/
│   ├── data.js
│   └── index.js
│
├── models/
│   ├── listing.js
│   ├── reviews.js
│   └── user.js
│
├── public/
│   ├── images/
│   ├── js/
│   │   ├── map.js
│   │   └── script.js
│   ├── new.css
│   └── style.css
│
├── routes/
│   ├── listings.js
│   ├── reviews.js
│   └── user.js
│
├── utils/
│   ├── CustomError.js
│   └── wrapAsync.js
│
├── views/
│   ├── Errors/
│   │   └── error.ejs
│   │
│   ├── includes/
│   │   ├── flash.ejs
│   │   ├── footer.ejs
│   │   └── navbar.ejs
│   │
│   ├── layouts/
│   │   └── boilerplate.ejs
│   │
│   ├── listing/
│   │   ├── edit.ejs
│   │   ├── index.ejs
│   │   ├── new.ejs
│   │   └── show.ejs
│   │
│   └── users/
│       ├── login.ejs
│       └── signup.ejs
│
├── .env.example
├── .gitignore
├── app.js
├── cloudConfig.js
├── find.js
├── hash.js
├── middleware.js
├── package.json
├── package-lock.json
├── README.md
└── schema.js
```

---

## 🔄 CRUD Operations

The application implements all four fundamental database operations.

| Operation | HTTP Method | Functionality |
|---|---|---|
| Create | POST | Add new listings and reviews |
| Read | GET | Display listings, details, and reviews |
| Update | PUT | Modify existing listings and reviews |
| Delete | DELETE | Remove listings and reviews |

These operations are implemented through Express routes, controllers, and Mongoose models.

---

## ⚙️ Installation & Setup

Follow these steps to run DestiNova locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd MAJOR-PROJECT
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add the required configuration:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_access_token
```

Use the exact variable names expected by your application. Never upload your actual `.env` file to GitHub.

### 5. Start the application

```bash
node app.js
```

Open your browser and visit:

```text
http://localhost:8080/listings
```

---

## 🔐 Security & Validation

- Password hashing for user credentials.
- Session-based user authentication.
- Protected routes and authorization checks.
- Server-side input validation using Joi.
- Centralized error handling.
- Environment variables for sensitive configuration.
- MongoDB session storage using connect-mongo.

---

## 🎯 Project Objectives

1. Understand full-stack web development.
2. Implement CRUD operations using MongoDB and Express.js.
3. Learn user authentication and authorization.
4. Integrate third-party services such as Cloudinary and Mapbox.
5. Understand MVC architecture.
6. Develop a responsive and interactive web application.
7. Gain practical experience with Git and GitHub.

---

## 🔮 Future Enhancements

- Advanced search and filtering.
- Wishlist and favourite listings.
- Booking and reservation functionality.
- User profile customization.
- Improved recommendation system.
- Advanced map-based destination discovery.

---

## 👨‍💻 Developer

**Developed by:** Amrinder Singh

**Project Name:** DestiNova

**Project Type:** Full-Stack Web Development

**Architecture:** MVC (Model-View-Controller)

---

## 📌 Conclusion

DestiNova demonstrates the practical implementation of full-stack web development concepts, including database management, authentication, authorization, CRUD operations, image uploads, geolocation, and responsive UI development.

The project helped develop practical experience in building a dynamic web application using modern JavaScript technologies and integrating external services.