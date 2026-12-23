# Spotify


Step-1 >> in terminal used npm init -y (It creates a package.json file without asking you any questions.)



step -2 >> used in terminal npm i express mongoose dotenv jsonwebtoken cookie-parser used in------------------

(express: the web framework for your backend. It handles routes (app.get, app.post), middleware, and sending responses. Example: POST /api/login.

mongoose: connects Node to MongoDB and lets you define schemas and models (User, Product) so you can create, read, update and delete data with simple functions.

dotenv: loads values from a .env file into process.env. You keep secrets there (MongoDB URL, JWT secret, port) so they stay out of your code and GitHub. Use it with require("dotenv").config() at the top of your main file.

jsonwebtoken (JWT): creates and verifies tokens for authentication. After a user logs in, you generate a token with jwt.sign(). On protected routes, you check it with jwt.verify() to confirm who the user is, which is also how you do role-based access (admin vs user).

cookie-parser: a middleware that lets Express read cookies from incoming requests (req.cookies). If you store the JWT in an HttpOnly cookie instead of localStorage, this is how you read it back.)



step -3 >>>   for starting the server we used the (npx nodemon server.js)