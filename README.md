# Simulated Patient Interviews

## Overview
Simulated Patient Interviews is a small Angular web application that allows a user to conduct a short interview with a simulated patient.

The user selects a **language** (English or German) and a **mood** (happy or sad).  
Based on this selection, the simulated patient initiates the conversation and replies consistently in the chosen language and tone.


## Features
- Language & mood selection
- Patient-first chat interaction
- Prompt-guarded AI behavior (patient role enforced)
- Collapsible, responsive sidebar
- Clear client–server separation



## Tech Stack
### Frontend (`/client`)
- Angular (standalone components, signals)
- TypeScript
- SCSS
- Angular Router
- ESLint + Prettier
- Unit tests

### Backend (`/server`)
- Node.js + Express
- OpenAI API
- Input validation & prompt guards



## Project Structure

```text
client/
  src/app/
    core/        # Services, models
    features/    # Welcome + Chat
    shared/      # Layout, Sidebar, Header
server/
  index.ts       # API + OpenAI integration
```

## Getting Started

### Backend
```bash
cd server
npm install
cp .env.example .env
# add OPENAI_API_KEY to .env
npm run dev
```

The API will run at:
http://localhost:3001


### Frontend
```bash
cd client
npm install
npm start
```

Open the app in your browser:
http://localhost:4200

### Design Notes

- The frontend **never communicates directly with OpenAI**
- All AI requests are proxied through the backend
- The backend enforces:
  - Allowed languages and moods
  - Message validation
  - Strict patient-only role behavior
  - Safety and anti-drift constraints
- The sidebar collapses into a compact rail on smaller screens (no modal drawer)
- The UI prioritizes clarity, responsiveness, and subtle mood signaling


### Scripts (Client)
```bash
npm run lint      # Lint codebase
npm run format    # Format with Prettier
npm run test      # Run unit tests
npm run build     # Production build
npm run check     # Lint + format + test + build
```

### Future Improvements
- Streaming responses
- Session history and replay
- End-to-end (E2E) tests
- Improved UX