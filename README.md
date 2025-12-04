# 🏠 Airbnb Clone

A full-stack web application that replicates the core functionality of Airbnb. Users can browse property listings, create new listings, leave reviews, and manage their accounts with secure authentication.

## ✨ Features

- **User Authentication**: Secure signup and login system with Passport.js
- **Property Listings**: Create, read, update, and delete listings with image uploads
- **Image Management**: Upload and store property images using Cloudinary
- **Reviews & Ratings**: Add reviews with ratings (1-5 stars) to property listings
- **User Authorization**: Listing owners can only edit/delete their own properties
- **Session Management**: Persistent user sessions stored in MongoDB
- **Responsive Design**: Bootstrap-styled EJS templates
- **Flash Messages**: Real-time user feedback on actions
- **Data Validation**: Server-side validation using Joi schema

## 🛠️ Tech Stack

**Backend:**
- Node.js & Express.js - Web server framework
- MongoDB - NoSQL database
- Mongoose - Database ODM
- Passport.js - Authentication middleware

**Frontend:**
- EJS - Templating engine
- CSS - Styling
- JavaScript - Client-side interactions

**External Services:**
- Cloudinary - Image storage and management
- MongoDB Atlas - Cloud database

## 📋 Prerequisites

- Node.js v18.20.8 or higher
- MongoDB Atlas account (for cloud database)
- Cloudinary account (for image uploads)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd airbnb-clone
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NODE_ENV=development
AtlasDB_Url=<your-mongodb-atlas-connection-string>
SESSION_SECRET=<your-session-secret-key>
CLOUD_NAME=<your-cloudinary-cloud-name>
CLOUD_API_KEY=<your-cloudinary-api-key>
CLOUD_API_SECRET=<your-cloudinary-api-secret>
```

### 4. Initialize Sample Data (Optional)

```bash
node init/index.js
```

This will populate the database with sample listings and users.

### 5. Start the Server

```bash
node app.js
```

The application will be available at `http://localhost:8000`

## 📖 Usage

### User Registration & Login

1. Click **Sign Up** to create a new account
2. Fill in your email and password
3. Click **Login** to access your account

### Browsing Listings

- Visit the home page to see all available listings
- Click on any listing to view details, reviews, and ratings

### Creating a Listing

1. Login to your account
2. Click **Add Listing**
3. Fill in property details (title, description, location, price)
4. Upload property images
5. Click **Create** to save

### Managing Your Listings

- **Edit**: Click the Edit button on your own listings
- **Delete**: Click the Delete button to remove a listing

### Adding Reviews

1. Navigate to any listing
2. Scroll to the reviews section
3. Add your comment and rating (1-5 stars)
4. Submit your review

## 📁 Project Structure

```
├── app.js                 # Main Express application
├── middleware.js          # Custom authentication & validation middleware
├── schema.js              # Joi validation schemas
├── cloudConfig.js         # Cloudinary configuration
│
├── routes/
│   ├── listing.js         # Listing routes (CRUD operations)
│   ├── review.js          # Review routes
│   └── user.js            # User authentication routes
│
├── controller/
│   ├── listing.js         # Listing business logic
│   ├── review.js          # Review business logic
│   └── user.js            # User authentication logic
│
├── models/
│   ├── listing.js         # Listing schema
│   ├── review.js          # Review schema
│   └── user.js            # User schema (Passport-Local-Mongoose)
│
├── init/
│   ├── data.js            # Sample listing data
│   └── index.js           # Database initialization script
│
├── public/                # Static files
│   ├── css/               # Stylesheets
│   ├── js/
│   │   └── script.js      # Client-side JavaScript
│   └── images/            # Image assets
│
└── views/                 # EJS templates
    ├── includes/          # Reusable components (navbar, footer)
    └── user/              # User pages (login, signup)
```

## 🔐 Authentication & Authorization

- **Passport.js**: Handles user authentication with local strategy
- **Session Storage**: User sessions are persisted in MongoDB for reliability
- **Middleware Protection**: Routes are protected with `isLoggedIn` and `isOwner` middleware
- **Password Security**: Passwords are hashed using passport-local-mongoose

## 🗄️ Database Models

### User
- `username` - Unique identifier (managed by Passport)
- `email` - User email address
- Hashed password (managed by Passport)

### Listing
- `title` - Property name
- `description` - Detailed description
- `price` - Nightly rate
- `location` - City/area
- `country` - Country name
- `image` - Cloudinary URL and filename
- `owner` - Reference to User
- `reviews` - Array of Review references

### Review
- `comment` - Review text
- `rating` - 1-5 star rating
- `author` - Reference to User
- `date` - Timestamp

## 🤝 Error Handling

The application includes comprehensive error handling:
- Custom `ExpressError` class for application errors
- `wrapAsync` utility to catch async route errors
- Centralized error page with status and message display
- Flash messages for user feedback

## 📝 API Routes

### Listings
- `GET /listings` - View all listings
- `GET /listings/new` - Render create form
- `POST /listings` - Create new listing
- `GET /listings/:id` - View listing details
- `GET /listings/:id/edit` - Render edit form
- `PUT /listings/:id` - Update listing
- `GET /listings/:id/delete` - Delete listing

### Reviews
- `POST /listings/:id/reviews` - Add review
- `DELETE /listings/:id/reviews/:reviewId` - Delete review

### Users
- `GET /signup` - Signup page
- `POST /signup` - Register user
- `GET /login` - Login page
- `POST /login` - Authenticate user
- `GET /logout` - Logout user

## 📚 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^5.1.0 | Web framework |
| mongoose | ^8.16.1 | Database ODM |
| passport | ^0.7.0 | Authentication |
| ejs | ^3.1.10 | View engine |
| multer | ^2.0.2 | File upload handling |
| cloudinary | ^1.37.2 | Image storage |
| joi | ^17.13.3 | Data validation |
| express-session | ^1.18.2 | Session management |
| connect-mongo | ^5.1.0 | MongoDB session store |

See `package.json` for complete dependency list.

## 🐛 Troubleshooting

### Connection Issues
- Verify MongoDB Atlas connection string in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas

### Image Upload Issues
- Confirm Cloudinary credentials are correct
- Check file size limits in multer configuration

### Authentication Problems
- Clear browser cookies and session data
- Restart the server after .env changes

## 🌐 Deployment

This project is designed for deployment on platforms like:
- Heroku
- Railway
- Render
- AWS

Ensure environment variables are set on your hosting platform.

## 👨‍💻 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see LICENSE file for details.

## 👤 Author

**Samrat-Madake**

## 🙏 Acknowledgments

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Passport.js Documentation](http://www.passportjs.org/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)

---

