# John Doe - Portfolio Website

A modern, professional, fully responsive portfolio website built with pure HTML5, CSS3, and Vanilla JavaScript.

## Features
- Dark/Light theme toggle with localStorage persistence
- Animated typing effect
- Scroll-reveal animations
- Animated skill progress bars
- Counter animations
- Project filtering (All / Frontend / Backend / Full Stack)
- Contact form with JavaScript validation
- Mobile-responsive hamburger menu
- Scroll progress indicator
- Back-to-top button
- Smooth scrolling
- Active navigation highlighting

## Tech Stack
- HTML5 (semantic)
- CSS3 (variables, flexbox, grid, glassmorphism)
- Vanilla JavaScript ES6+
- Google Fonts (Poppins)
- Font Awesome 6 icons

## Project Structure
```
portfolio/
├── index.html
├── css/
│   ├── style.css         # Main styles
│   ├── animations.css    # Keyframes & reveal animations
│   └── responsive.css    # Media queries
├── js/
│   ├── script.js         # Core: menu, misc
│   ├── typing.js         # Typing effect
│   ├── projects.js       # Project/cert data & rendering
│   ├── scroll.js         # Scroll features
│   ├── contact.js        # Form validation
│   └── theme.js          # Dark/light theme
├── images/
│   ├── profile/          # Profile photos
│   ├── projects/         # Project screenshots
│   ├── certificates/     # Certificate images
│   └── icons/
├── assets/
│   └── resume.pdf
└── README.md
```

## Setup
1. Clone or download the repository
2. Add your profile photo at `images/profile/profile.jpg`
3. Add project screenshots in `images/projects/`
4. Add your resume PDF at `assets/resume.pdf`
5. Edit data in `js/projects.js` to add your real projects and certifications
6. Update personal info in `index.html`
7. Deploy to GitHub Pages or any static host

## Deployment (GitHub Pages)
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```
Then enable GitHub Pages in the repository Settings > Pages.

## License
MIT - Free to use and customize.
