# Shruti Thapa — Portfolio

A soft pastel elegant personal portfolio built with **React + JavaScript**.

## 🚀 Getting Started

### 1. Install Node.js
Download and install from: https://nodejs.org (choose the LTS version)

### 2. Install dependencies
Open your terminal in this folder and run:
```
npm install
```

### 3. Start the development server
```
npm start
```
This opens the site at http://localhost:3000

### 4. Build for production (to deploy)
```
npm run build
```
This creates a `build/` folder you can upload anywhere.

---

## 📁 Project Structure

```
shruti-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── photo.jpg        ← your photo goes here
│   ├── components/
│   │   ├── Cursor.jsx / .css
│   │   ├── Petals.jsx / .css
│   │   ├── Navbar.jsx / .css
│   │   ├── Hero.jsx / .css
│   │   ├── About.jsx / .css
│   │   ├── Skills.jsx / .css
│   │   ├── Projects.jsx / .css
│   │   ├── Contact.jsx / .css
│   │   └── Footer.jsx / .css
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## 🖼️ Changing your photo
Replace `src/assets/photo.jpg` with your own image (keep the same filename, or update the import in `Hero.jsx` and `About.jsx`).

## ✏️ Editing content
- **Hero text** → `src/components/Hero.jsx`
- **About bio** → `src/components/About.jsx`
- **Skills** → `src/components/Skills.jsx`
- **Projects** → `src/components/Projects.jsx`
- **Contact links** → `src/components/Contact.jsx`

## 🌐 Deploying (free options)

### Vercel (recommended — easiest)
1. Push this folder to GitHub
2. Go to vercel.com → Import your repo → Deploy ✓

### Netlify
1. Run `npm run build`
2. Drag the `build/` folder to netlify.com/drop ✓

### GitHub Pages
1. Run `npm install gh-pages --save-dev`
2. Add to package.json: `"homepage": "https://yourusername.github.io/shruti-portfolio"`
3. Run `npm run build` then `npx gh-pages -d build`
