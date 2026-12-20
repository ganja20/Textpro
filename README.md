TextPro API

A simple Node.js REST API wrapper for generating text effects using TextPro.me.

Overview

TextPro API is an experimental project built with Node.js and Express.js. It sends requests to predefined TextPro.me text effect pages using Axios.

Current Features

- Advanced Glow Text Effect
- Blackpink Logo Style
- HTTP request handling with Axios
- Express.js server
- Configurable server port

Technologies

- Node.js
- Express.js
- Axios
- Body-parser
- JavaScript

Installation

Clone the repository:

git clone https://github.com/ganja20/Textpro.git

Navigate to the project directory:

cd Textpro

Install dependencies:

npm install

Configuration

The default server port is "3000".

You can configure a different port using the "PORT" environment variable.

API Reference

GET /textpro

The application defines a text effect endpoint.

Query parameters:

Parameter| Description
"number"| Selects a predefined text effect
"text"| Text to be used in the effect

Currently configured effects:

Number| Effect
"1"| Advanced Glow
"2"| Blackpink Logo

Example request format:

GET /textpro?number=1&text=Hello

Note: The endpoint implementation and upstream response parsing are currently incomplete. This example describes the intended request format, not a verified working response.

Project Structure

Textpro/
├── app.js
├── package.json
└── README.md

Roadmap

- [ ] Complete API endpoint implementation
- [ ] Parse generated image URLs correctly
- [ ] Add input validation
- [ ] Improve error handling
- [ ] Add more text effects
- [ ] Add API documentation
- [ ] Implement automated tests
- [ ] Add rate limiting
- [ ] Add Docker support

Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes.
5. Submit a Pull Request.

Security

- Validate all incoming requests.
- Avoid exposing sensitive credentials.
- Respect the terms and usage policies of third-party services.

Author

MD RIAD

GitHub: https://github.com/ganja20

Repository: https://github.com/ganja20/Textpro

License

No license has currently been specified. Check the repository for licensing updates.

---
