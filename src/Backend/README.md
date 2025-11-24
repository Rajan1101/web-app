# Node.js Backend

This backend uses Express.js and supports both MongoDB (via Mongoose) and SQL databases (via Sequelize).

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Configure `.env` for your database credentials.
3. Start the server:
   ```
   npm start
   ```

## API
- `GET /api/status` — Returns connection status for MongoDB and SQL.

## Database
- MongoDB connection string: `MONGO_URI` in `.env`
- SQL config: `SQL_DB`, `SQL_USER`, `SQL_PASS`, `SQL_HOST`, `SQL_DIALECT` in `.env`
