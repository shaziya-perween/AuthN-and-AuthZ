# AuthN-and-AuthZ
Authentication is the backbone of any secure application. In the world of Node.js and Express, JWT (JSON Web Tokens) has become a standard choice for managing authentication and authorization.

But once you generate a JWT, how should the client send it back to the server?

In practice, there are three common approaches:

1.Sending token in the request body (req.body.token)

2.Sending token via cookies (req.cookies.token)

3.Sending token in the Authorization header (req.headers.authorization)
