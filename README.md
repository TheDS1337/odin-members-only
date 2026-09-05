This is a sample project to showcase the things I've learned when it comes to a basic backend project with authentication and database manipulation (in PostgreSQL).

# Environment variables
The .env file contains the following variables:
```
PORT=8080
DB_HOST=
DB_USER=
DB_NAME=
DB_PASSWORD=
DB_PORT=

CLUB_PASSCODE=123459876
```
if you have come this far, you'll be relieved to know that in order to enter the club, you should type the passcode "123459876" :]

# Database tables
So, for the tables, here's how they should look like:
```
CREATE TABLE users (
   id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
   username VARCHAR(32),
   password VARCHAR(64),
   first_name VARCHAR(32),
   last_name VARCHAR(32),
   is_in_club BOOLEAN DEFAULT false,
   is_admin BOOLEAN DEFAULT false
);

CREATE TABLE messages (
   id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
   title VARCHAR(128),
   content TEXT,
   time_written TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
   author_id INTEGER REFERENCES users(id)
);
```
