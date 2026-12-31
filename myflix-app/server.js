require('dotenv').config(); 
const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const session = require('express-session');
const { S3Client } = require('@aws-sdk/client-s3'); 
const multer = require('multer'); 
const multerS3 = require('multer-s3'); 

const app = express();
const port = 8080;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session Setup
app.use(session({
    secret: 'myflix-super-secret-key',
    resave: false,
    saveUninitialized: false
}));

// AWS S3 Setup
const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

// 🔥 MULTER-S3 SETUP (WITH IDM & STREAMING FIX) 🔥
const upload = multer({
    storage: multerS3({
        s3: s3,
        bucket: process.env.AWS_BUCKET_NAME,
        contentType: multerS3.AUTO_CONTENT_TYPE, // S3 ko batayega ki ye Video/Image hai
        contentDisposition: 'inline', // Browser ko bolega Download mat kar, Play kar!
        metadata: (req, file, cb) => cb(null, { fieldName: file.fieldname }),
        key: (req, file, cb) => cb(null, Date.now().toString() + '-' + file.originalname) 
    })
});

// AWS RDS Database Pool Connection
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 3306,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

pool.getConnection((err, connection) => {
    if (err) console.error('❌ RDS Connection FAIL:', err);
    else {
        console.log('✅ BAWAAL! MyFlix connected to AWS RDS Pool');
        connection.release();
    }
});

// ROUTES

// SIGN UP
app.post('/signup', (req, res) => {
    const { username, email, password } = req.body;
    pool.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)", [username, email, password], (err) => {
        if (err) return res.send("<h1 style='color:red; text-align:center;'>Signup Fail! Email already exists. <a href='/'>Go Back</a></h1>");
        req.session.user = { username, email };
        res.redirect('/dashboard.html');
    });
});

// LOGIN
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    pool.query("SELECT * FROM users WHERE email = ? AND password = ?", [email, password], (err, results) => {
        if (err || results.length === 0) return res.send("<h1 style='color:red; text-align:center;'>Login Fail! Incorrect Credentials. <a href='/'>Go Back</a></h1>");
        req.session.user = { username: results[0].username, email: results[0].email };
        res.redirect('/dashboard.html');
    });
});

// UPLOAD MOVIE (POSTER + VIDEO) TO S3 & RDS
app.post('/upload-movie', upload.fields([
    { name: 'poster', maxCount: 1 },
    { name: 'video', maxCount: 1 }
]), (req, res) => {
    if (!req.files || !req.files.poster || !req.files.video) {
        return res.status(400).send('Bhai Movie Poster aur Video file dono select karna zaroori hai!');
    }
    
    const title = req.body.title || "Untitled Movie";
    const imageUrl = req.files.poster[0].location;
    const videoUrl = req.files.video[0].location;
    const uploadedBy = req.session.user ? req.session.user.username : "Admin";

    const query = "INSERT INTO movies (title, image_url, video_url, uploaded_by) VALUES (?, ?, ?, ?)";
    pool.query(query, [title, imageUrl, videoUrl, uploadedBy], (err) => {
        if (err) {
            console.error("Movie save error:", err);
            return res.status(500).send("Database error while saving movie metadata.");
        }
        console.log("🔥 Poster & Video successfully S3 par upload ho gaye aur Streaming ke liye ready hain!");
        res.redirect('/dashboard.html');
    });
});

// API TO FETCH MOVIES
app.get('/api/movies', (req, res) => {
    pool.query("SELECT * FROM movies ORDER BY id DESC", (err, results) => {
        if (err) return res.status(500).json({ error: "Failed to fetch movies" });
        res.json(results);
    });
});

// API TO GET USER INFO
app.get('/api/user-info', (req, res) => {
    if (!req.session.user) return res.status(401).json({ error: "Unauthorized" });
    res.json(req.session.user);
});

// LOGOUT
app.get('/logout', (req, res) => {
    req.session.destroy(() => res.redirect('/'));
});

app.listen(port, () => console.log(`🚀 MyFlix running on http://localhost:${port}`));