Pastebin-Lite
Project Description
Pastebin-Lite is a simple web application that allows users to create text pastes and share them via a unique URL. Each paste can optionally expire after a set time or number of views, after which it becomes unavailable.

Running the Project Locally
Prerequisites
Node.js (v18+)
npm
Redis instance (Upstash recommended)

Steps
git clone https://github.com/your-username/pastebin-lite.git
cd pastebin-lite
npm install


Persistence Layer
The application uses Redis (Upstash) for data persistence. Redis ensures paste data survives across serverless requests and supports efficient enforcement of time-based expiry and view-count limits.
