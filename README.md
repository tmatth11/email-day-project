# Job Offer Email Generator

![Cover Photo](image.png)

This is a simple web application that generates a job offer email based on user input. Upon submitting the form, it sends a POST request to the backend, which then sends an HTML email to the candidate using SendGrid.

## Prerequisites

- Node.js and npm installed
- SendGrid account and API key
- LiveServer extension for VS Code

## Setup

### Backend

1. Navigate to the `backend` directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the same directory with the following content:
```
SENDGRID_API_KEY=your_sendgrid_api_key
PORT=your_port_number
```

4. Start the backend server:
```bash
npm start
```

### Frontend

1. Navigate to the `frontend` directory in another terminal:
```bash
cd frontend
```

2. Open up the directory in VSCode or use this command.
```bash
code .
```

3. Open up the `index.html` file.

4. Click the "Go Live" button on the bottom right.
