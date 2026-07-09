# Netflix Clone - React Frontend

A responsive Netflix landing page clone built with React.js, featuring multi-page navigation, video backgrounds, and a modern UI design that mimics the Netflix experience.

## 📋 Project Overview

This project is a frontend-only Netflix clone that includes:

- **Landing Page (/)** - Netflix-style hero section with background video, feature highlights, and FAQ
- **Profile Selection (/select)** - Profile selection screen with animated intro video
- **Home Page (/select/home)** - Main Netflix home interface with navigation and movie rows

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| React.js | ^19.2.4 | Frontend library |
| React Router DOM | ^7.13.1 | Client-side routing |
| React Scripts | 5.0.1 | Build tooling (Create React App) |

## 💻 Prerequisites

Before running this project, ensure you have the following installed on your system:

### Required Technologies

1. **Node.js** (version 16.x or higher recommended)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js) or **yarn**
   - npm verify: `npm --version`
   - yarn verify: `yarn --version`

3. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/
   - Verify: `git --version`

## 🚀 Setup & Installation - Step by Step

### Step 1: Get the Project Files

**Option A: Clone the Repository**
```bash
git clone <repository-url>
cd netflix
```

**Option B: Download and Extract**
- Download the project as a ZIP file
- Extract to your desired location
- Navigate to the `netflix` directory

### Step 2: Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

or if using yarn:

```bash
yarn install
```

This will install all dependencies listed in `package.json`:
- `react` and `react-dom` - Core React libraries
- `react-router-dom` - For navigation between pages
- `react-scripts` - Create React App scripts
- Testing libraries (jest, testing-library/*)

**Expected Output:** The installation will download ~38,000+ files to `node_modules/` and create `node_modules/.package-lock.json`.

### Step 3: Start the Development Server

```bash
npm start
```

or

```bash
yarn start
```

**Expected Output:** You should see:
```
Compiled successfully!
You can now view netflix in the browser.
  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

The browser should automatically open to `http://localhost:3000`. If it doesn't, manually navigate to that URL.

## 📱 Application Navigation & User Flow

### Page 1: Landing Page (`/`) - About Component

**URL:** `http://localhost:3000/`

**Features:**
- Netflix-style background image with overlay
- Netflix logo in navigation
- "Sign In" and "English" buttons in header
- Hero section with:
  - Headline: "Enjoy big Movies, Hit series and more from Rs 199."
  - Email input field
  - "Get Started" button → **Navigates to:** `/select`

**User Interaction:**
1. Enter email address in the input field
2. Click "Get Started" button
3. **Expected Result:** Redirects to Profile Selection page (`/select`)

### Page 2: Profile Selection (`/select`) - Profiles Component

**URL:** `http://localhost:3000/select`

**Features:**
- Introductory video plays automatically (4.4 seconds)
- After video: Profile selection UI appears
- "Who's Watching?" heading with 4 profile options:
  - All profiles are clickable and navigate to Home page
  - Profile 1, 2, 3, 4 (all with navigation functionality)

**User Interaction:**
1. Wait for or skip the intro video (4.4s auto-transition)
2. Click on any profile image
3. **Expected Result:** Redirects to Home page (`/select/home`)

### Page 3: Netflix Home (`/select/home`) - Mp1 Component

**URL:** `http://localhost:3000/select/home`

**Features:**
- Fixed navigation bar with Netflix logo and menu items
- Hero banner with "Friends" TV show image
- "Play" button (opens YouTube link in new tab)
- Show description text
- Content rows powered by `Mp2` component:
  - "Bollywood Blockbusters" - 6 movie thumbnails with YouTube trailers
  - "US TV Comedies" - 6 TV show thumbnails with YouTube trailers
- All movie/TV show thumbnails are clickable and open their respective trailers on YouTube in a new tab

**Navigation Menu Items:**
- Home | Shows | Movies | Popular (currently display-only, no functionality)

**User Interaction:**
1. View content rows with movie/TV show thumbnails
2. Click any movie/TV show thumbnail to watch its trailer on YouTube
3. Click "Play" button to watch Friends playlist on YouTube
4. **Expected Result:** Opens respective YouTube trailers in new browser tab

## 📂 Project Structure

```
netflix/
├── public/
│   ├── favicon.ico
│   ├── index.html          # Main HTML template
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── Components/
│   │   ├── About.js         # Landing page component
│   │   ├── About_s.css      # Landing page styles
│   │   ├── Profiles.js      # Profile selection component
│   │   ├── Mp1.js           # Main home page component
│   │   ├── Mp2.js           # Reusable movie row component
│   │   ├── assets/
│   │   │   ├── images/      # All image assets (logos, movie posters, profiles)
│   │   │   └── videos/      # Video assets (background videos)
│   │   └── index.css
│   ├── App.js               # Main App with routes
│   ├── App.css
│   ├── index.js             # Entry point
│   ├── index.css
│   ├── reportWebVitals.js
│   └── setupTests.js
├── package.json
└── README.md
```

## 🎯 Available npm Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode at `http://localhost:3000` |
| `npm test` | Launches test runner in interactive watch mode |
| `npm run build` | Builds the app for production (creates `build/` folder) |
| `npm run eject` | Removes build dependency (one-way operation - avoid unless necessary) |

## 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
```

**Expected Output:** Creates a `build/` directory with:
- Minified JavaScript and CSS files
- Static assets with hashed filenames
- Production-ready deployment files

To deploy, serve the contents of the `build/` folder using any static file server (e.g., `npx serve build`).

## 🧪 Running Tests

```bash
npm test
```

**Note:** The project includes basic test setup but no custom tests have been written. Tests use Jest and React Testing Library.

## 📝 Notes & Known Behaviors

### Current Limitations
- Navigation menu items (Shows, Movies, Popular) are placeholders without functionality
- FAQ accordion items don't expand on click
- No backend integration - this is a static frontend demo

### Browser Compatibility
The app uses modern React features and may require:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Ports
- Development server runs on port **3000** by default
- If port 3000 is in use, React will prompt to use another port

## 🔧 Troubleshooting

### Common Issues

1. **"node is not recognized"** - Node.js is not installed or PATH not configured
   - Install Node.js from https://nodejs.org/

2. **"Cannot find module 'react-scripts'"** - Dependencies not installed
   - Run `npm install` in the project directory

3. **Port 3000 already in use**
   - Close other applications using port 3000
   - Or React will automatically suggest an alternative port

4. **Images/videos not loading**
   - Ensure you're running from the project root directory
   - Check that `src/Components/assets/` folder exists with all media files

## 📄 License

This project is for educational/demo purposes only. Netflix is a trademark of Netflix, Inc.

---

**Created with Create React App** - This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).