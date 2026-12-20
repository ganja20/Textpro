✨ TEXTPRO

Turn Plain Text Into Creative Visuals.

<p align="center">
  A lightweight REST API wrapper for text effects.
</p><p align="center">
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-API-black?style=for-the-badge&logo=express" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=for-the-badge&logo=javascript" />
  <img src="https://img.shields.io/badge/Open%20Source-♥-purple?style=for-the-badge" />
</p>---

◈ About

TextPro is a Node.js-based REST API project that connects with TextPro.me to process creative text-effect requests.

Designed with simplicity and extensibility in mind, it provides a starting point for developers who want to integrate text effects into their applications.

⚡ Features

Feature| Description
🎨 Text Effects| Predefined creative text styles
🚀 REST API| Simple HTTP-based interface
⚙️ Express.js| Lightweight server architecture
📡 Axios| HTTP request handling
🛡️ Validation| Basic request validation
⏱️ Timeout| Configurable upstream request timeout
📦 JSON| Structured API responses

🎭 Available Effects

ID| Effect
"1"| Advanced Glow
"2"| Blackpink Logo

Additional effects may be introduced in future releases.

🧩 Getting Started

Requirements

- Node.js
- npm
- Internet connection

Installation

git clone https://github.com/ganja20/Textpro.git

cd Textpro

npm install

Run Locally

npm start

The server runs on port "3000" by default.

Set a custom port using the "PORT" environment variable.

🔌 API Reference

Base URL

http://localhost:3000

Health Check

GET /health

Available Effects

GET /effects

Text Effect Request

GET /textpro?number=1&text=Hello

Query Parameters

Parameter| Type| Required| Description
"number"| Integer| Yes| Effect ID
"text"| String| Yes| Text input

Response Format

{
  "success": true,
  "effect": "Advanced Glow",
  "message": "Upstream request completed.",
  "contentType": "text/html",
  "result": "..."
}

The actual upstream response may differ. Image generation and image URL extraction are not yet guaranteed.

📁 Project Structure

Textpro/
│
├── app.js
├── package.json
├── package-lock.json
└── README.md

🗺️ Roadmap

- [x] Express.js API foundation
- [x] Basic text effect routing
- [x] Input validation
- [x] Upstream request timeout
- [ ] Image URL extraction
- [ ] More text effects
- [ ] Interactive web interface
- [ ] API documentation
- [ ] Automated testing
- [ ] Docker support
- [ ] API key authentication

🛠️ Built With

- "Node.js" (https://nodejs.org/)
- "Express" (https://expressjs.com/)
- "Axios" (https://axios-http.com/)
- "TextPro.me" (https://textpro.me/)

🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes.
5. Open a Pull Request.

Please keep contributions clean, documented, and focused.

🔐 Security & Usage

- Never expose private credentials.
- Validate user input.
- Respect third-party service terms.
- Avoid excessive requests to upstream services.
- Do not use this project to access private user data.

📄 License

No license has been specified yet. Please check the repository for licensing information.

---

<p align="center">
  <b>TEXT PRO · CREATE SOMETHING DIFFERENT.</b>
  <br/>
  <sub>Simple APIs. Creative possibilities.</sub>
</p>
