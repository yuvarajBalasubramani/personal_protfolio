# Student Portfolio Website

A simple, clean, and responsive portfolio website built with React and Vite.

## Project Structure

- `src/components`: Reusable UI components (Navbar, Footer, ProjectCard).
- `src/pages`: Page components (Home, About, Projects, Contact).
- `src/styles`: CSS files for styling.
- `src/App.jsx`: Main application component with routing.
- `src/main.jsx`: Entry point.

## How to Run Locally

1.  **Install Dependencies**
    ```bash
    npm install
    ```
    *Note: If you encounter issues with `npm install`, try clearing your cache `npm cache clean --force` or checking your Node.js version.*

2.  **Start the Development Server**
    ```bash
    npm run dev
    ```

3.  Open your browser and navigate to `http://localhost:5173`.

## Customization

-   **Personal Info**: Update `src/pages/Home.jsx`, `src/pages/About.jsx`, and `src/components/Footer.jsx` with your own details.
-   **Projects**: Edit the `projectList` array in `src/pages/Projects.jsx` to add your own projects.
-   **Styles**: Modify `src/styles/global.css` or individual component CSS files to change the look and feel.

## Deployment

### Vercel (Recommended)

1.  Push your code to GitHub.
2.  Go to [Vercel](https://vercel.com) and sign up/login.
3.  Click "Add New Project" and select your GitHub repository.
4.  Vercel will detect Vite and deploy automatically.

### GitHub Pages

1. Update `vite.config.js` to set the base URL:
   ```js
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   // https://vitejs.dev/config/
   export default defineConfig({
     plugins: [react()],
     base: '/your-repo-name/', // Replace 'your-repo-name' with your repository name
   })
   ```
2. Build the project: `npm run build`
3. Deploy the `dist` folder.
