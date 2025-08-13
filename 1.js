//import the express module
const express = require('express');
//create an app instance
const app = express();
//gave a port
const port = 8080;

//defining route for GET requests to the root URL
app.get('/', (req, res) => {
    res.send('Hello!');
});

app.post('/', (req, res) => {
    res.send('POST');
});

app.get('/about', (req, res) => {
    res.send('About Page!');
});

/*
//catch all other routes
app.all('*', (req, res) => {
    res.status(404).send('404 - page not found');
});*/



/*
//Routes
app.get() - handle GET requests
app.post() - POST requests
app.put() - PUT
app.delete() - DELETE
app.all() - handles all HTTP methods (GET, POST, PUT, DELETE, etc.)
*/

/*
Route parameters - named URL segments that capture value at spec pos of url

ex: users/:userID/books/:bookID
can be accessed via 'req.params'
*/

app.get('/users/:userId/books/:bookId', (req, res) => {
  // Access parameters using req.params
  res.send(`User ID: ${req.params.userId}, Book ID: ${req.params.bookId}`);
});


/*
Query parameters - key value pairs appear after '?' in a URL
ex: google.com/search?q=express&page=2
q=express and page=2 are query params 
access using 'req.query.name'
*/

app.get('/search', (req, res) => {
  // Access query parameters using req.query
  const { q, category } = req.query;
  res.send(`Search query: ${q}, Category: ${category || 'none'}`);
});

//ex: http://localhost:8080/search?q=express&category=framework

/*
Middleware: functions, access to request object (req), response object (res)
and the next middleware function in the stack (next)

They can execute any code, modify req and res objects, end req-res cycle
and call the next middleware in the stack

*/


//starting the server
app.listen(port, () => {
    console.log(`Example app listening at port: ${port}`);
});
