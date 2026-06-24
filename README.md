# URL Shortener

A simple URL Shortener built with Node.js, Express.js, and MongoDB. It converts long URLs into short and shareable links while tracking visit history.

## Features

- Shorten long URLs
- Redirect to original URLs
- Store URLs in MongoDB
- Track visit history
- REST API support

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd url-shortener
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a `.env` file in the root directory.

```env
MONGO_URL=your_mongodb_connection_string
PORT=8000
```

### Run Project

```bash
npm start
```

For development:

```bash
npm run dev
```
