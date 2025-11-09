import { Sequelize } from 'sequelize';

// Read DB configuration from environment variables with sensible defaults
// Force lowercase to ensure consistency
const DB_NAME = (process.env.DB_NAME || 'sg_employee').toLowerCase();
const DB_USER = process.env.DB_USER || 'root';
const DB_PASS = process.env.DB_PASS || 'Swarajya@8010';
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_DIALECT = process.env.DB_DIALECT || 'mysql';

const db = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    host: DB_HOST,
    dialect: DB_DIALECT,
    logging: false, // disable verbose SQL logging by default
    define: {
        freezeTableName: true // prevent Sequelize from pluralizing table names
    },
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

export default db;