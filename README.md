# Nandhakumar K - Portfolio Website

A modern portfolio website built with **React** and **TypeScript** featuring professional sections for summary, skills, education, certificates, internship, experience, and languages.

## Features

- ✨ Modern, responsive design
- 🎨 Clean and professional styling
- 📱 Mobile-friendly layout
- ⚡ Built with Vite for fast development
- 🔷 TypeScript for type safety
- 🎯 Component-based architecture

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx       # Header with name and profile
│   ├── ContactBar.tsx   # Contact information
│   ├── LeftColumn.tsx   # Skills and Education
│   ├── RightColumn.tsx  # Summary, Certificates, Internship, Experience
│   ├── Footer.tsx       # Footer
│   └── *.css            # Component styles
├── App.tsx              # Main App component
├── index.css            # Global styles
├── main.tsx             # Entry point
├── data.ts              # Portfolio data
└── types.ts             # TypeScript interfaces
```

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your profile photo (optional):**
   - Replace `public/profile.svg` with your profile image (recommended: square image, 150x150px or larger)
   - Or update the image path in `src/components/Header.tsx`

3. **Update portfolio data (optional):**
   - Edit `src/data.ts` to customize your portfolio information

## Development

Start the development server:
```bash
npm run dev
```

The site will open automatically in your browser at `http://localhost:5173`

## Type Checking

Run TypeScript type checking:
```bash
npm run type-check
```

## Building

Build for production:
```bash
npm run build
```

The optimized files will be in the `dist/` directory.

## Preview

Preview the production build:
```bash
npm run preview
```

## Customization

All portfolio data is centralized in `src/data.ts`. Update the following information:

- **Name & Title:** Change `name` and `title` fields
- **Summary:** Update the `summary` field
- **Contact:** Modify `contact` object with your information
- **Skills:** Add/remove items in the `skills` array
- **Education:** Update `education` fields
- **Certificates:** Modify the `certificates` array
- **Internship:** Update `internship` details
- **Experience:** Add/remove items in the `experience` array
- **Languages:** Modify the `languages` array

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **CSS3** - Styling

## License

© 2026 Nandhakumar K. All rights reserved.
