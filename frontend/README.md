# LinuxLab AI Frontend

Modern, responsive web interface for the LinuxLab AI command assistant.

## Features

- 🎨 Beautiful UI with dark/light mode
- 📱 Fully responsive design
- ⚡ Real-time command search
- 📋 Copy commands to clipboard
- 💡 Syntax highlighting
- 🔍 Category-based color coding
- 📖 Direct links to man pages

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- TailwindCSS
- React Hooks

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Configuration

The API endpoint is configured in `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Make sure the backend is running before starting the frontend.

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── ChatInterface.tsx    # Main chat component
│   ├── CommandCard.tsx      # Command display card
│   ├── Footer.tsx           # Footer component
│   ├── Header.tsx           # Header with dark mode toggle
│   ├── QueryInput.tsx       # Search input
│   └── WelcomeScreen.tsx    # Welcome/landing screen
└── public/              # Static assets
```

## Features Breakdown

### Dark Mode
Toggle between light and dark themes with smooth transitions.

### Command Cards
- Category badges with color coding
- Copy to clipboard functionality
- Expandable example outputs
- Direct links to documentation

### Search Interface
- Real-time search
- Loading states
- Error handling
- Empty state messages

### Responsive Design
Works seamlessly on desktop, tablet, and mobile devices.

## Development

### Adding New Components

Create components in the `components/` directory and import them where needed.

### Styling

Uses TailwindCSS utility classes. Customize colors and themes in `tailwind.config.ts`.

### API Integration

API calls are made in `ChatInterface.tsx`. Update the endpoint in `.env.local` if needed.

## Troubleshooting

### API Connection Issues

If you see "Failed to connect to the backend":
1. Ensure backend is running on port 8000
2. Check `.env.local` has correct API URL
3. Verify CORS is enabled in backend

### Build Errors

Clear Next.js cache:
```bash
rm -rf .next
npm run dev
```

## License

Part of LinuxLab AI FYP Project 2026
