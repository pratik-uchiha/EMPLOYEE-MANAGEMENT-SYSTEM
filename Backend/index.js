import dotenv from 'dotenv';

// Load environment variables as early as possible so config modules pick them up
dotenv.config();

import express from 'express';
import cors from 'cors';
import session from 'express-session';
import db from './config/Database.js';

import SequelizeStore from 'connect-session-sequelize';
import FileUpload from 'express-fileupload';

import UserRoute from './routes/UserRoute.js';
import DataJabatanRoute from './routes/DataJabatanRoute.js';
import AuthRoute from './routes/AuthRoute.js';
import DataKehadiranRoute from './routes/DataKehadiranRoute.js';
import PotonganRoute from './routes/PotonganRoute.js';
import LeaveRoute from './routes/LeaveRoute.js';
import Leave from './models/LeaveModel.js';
import PerformanceRoute from './routes/PerformanceRoute.js';
import Announcement from './models/AnnouncementModel.js';

const app = express();

const sessionStore = SequelizeStore(session.Store);
const store = new sessionStore({
    db: db
});

// Validate important env vars early and provide sensible defaults
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const APP_PORT = process.env.APP_PORT || 5000;
if (!process.env.SESS_SECRET) {
    console.warn('Warning: SESS_SECRET is not set. Please add SESS_SECRET to your .env for production use.');
}

// Middleware
app.use(session({
    secret: process.env.SESS_SECRET || 'dev_secret',
    resave: false,
    saveUninitialized: false,
    store: store,
    cookie: {
        secure: false, // Set to true only in HTTPS production
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        sameSite: 'lax'
    }
}));

app.use(cors ({
    credentials: true,
    origin: FRONTEND_URL
}));

app.use(express.json());

app.use(FileUpload());
app.use(express.static("public"));

app.use(UserRoute);
app.use(DataJabatanRoute);
app.use(AuthRoute);
app.use(DataKehadiranRoute);
app.use(PotonganRoute);
app.use(LeaveRoute);
app.use(PerformanceRoute);

// store.sync();

// Test database connection before starting server
(async () => {
    try {
        await db.authenticate();
        const dbName = (process.env.DB_NAME || 'sg_employee').toLowerCase();
        
        // Verify which database we're actually connected to
        const [results] = await db.query("SELECT DATABASE() as current_db");
        const actualDb = results[0]?.current_db || 'unknown';
        
        console.log('✅ Database connection has been established successfully.');
        console.log(`📊 Configured database name: ${dbName}`);
        console.log(`🔍 Actually connected to database: ${actualDb}`);
        console.log(`🔗 Database host: ${process.env.DB_HOST || 'localhost'}`);
        console.log(`👤 Database user: ${process.env.DB_USER || 'root'}`);
        
        if (actualDb.toLowerCase() !== dbName.toLowerCase()) {
            console.warn(`⚠️  WARNING: Database name mismatch! Expected: ${dbName}, Actual: ${actualDb}`);
        }

        // Ensure new tables exist (leave applications, announcements)
        await Leave.sync();
        await Announcement.sync();
    } catch (error) {
        console.error('❌ Unable to connect to the database:', error.message);
        console.error('Please check your database configuration in .env file');
        console.error(`Attempted to connect to: ${(process.env.DB_NAME || 'sg_employee').toLowerCase()}`);
        process.exit(1);
    }
})();

app.listen(APP_PORT, () => {
    console.log(`Server up and running on port ${APP_PORT}...`);
});