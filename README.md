# 🎯 STRIKE Hackathon - Project Showcase Platform

> A stunning, fully responsive web platform built with pure HTML & CSS (no JavaScript!) showcasing the power of modern CSS and creative web design.

[![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red.svg)](https://github.com/samirsingh67)
[![HTML](https://img.shields.io/badge/HTML-5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS-3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## ✨ What Makes This Special?

This isn't just another hackathon project - it's a demonstration of what's possible with **zero JavaScript**! Every interaction, animation, and user experience element is crafted using only HTML5 and CSS3.

### 🚀 Key Features

- **🎨 Pure CSS Magic** - All animations, transitions, and effects built without a single line of JS
- **📱 Fully Responsive** - Looks stunning on all devices from mobile to 4K displays
- **♿ Accessible** - Built with semantic HTML and ARIA labels
- **⚡ Lightning Fast** - No JavaScript means instant load times
- **🎭 CSS-Only Modal** - Interactive form modal using the `:target` pseudo-class
- **🌈 Modern Design** - Glassmorphism, gradients, and smooth animations
- **📧 Form Integration** - Ready to connect with Formspree for submissions

## 🎬 Live Demo

🌐 **[View Live Demo](https://your-demo-url.lovable.app)**

📱 **[See LinkedIn Post](https://www.linkedin.com/posts/samir-singh-240157339_html-css-webdevelopment-activity-7380996255017086976-s_3G)**

## 🛠️ Technologies Used

- **React** + **TypeScript** - Component architecture
- **Tailwind CSS** - Utility-first styling
- **Vite** - Next-generation build tool
- **Radix UI** - Accessible component primitives

## 📸 Screenshots

### Hero Section
Beautiful gradient background with animated elements

### Project Showcase
CSS Grid layout with hover effects

### Submission Form
CSS-only modal with form validation

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/samirsingh67/strike-hackathon.git
   cd strike-hackathon
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

### 🎯 Building for Production

```bash
npm run build
# or
bun run build
```

The optimized build will be in the `dist` folder, ready to deploy!

## 📝 Form Setup

To enable the submission form:

1. Sign up at [Formspree](https://formspree.io)
2. Create a new form
3. Replace `YOUR_FORM_ID` in the form action with your Formspree form ID
4. That's it! Start receiving submissions

## 🎨 Customization

### Colors & Theme

All colors are defined in `src/index.css` using CSS variables:

```css
--primary: [your-color];
--secondary: [your-color];
--background: [your-color];
```

### Adding Projects

Update the projects array in `src/pages/Index.tsx`:

```typescript
const projects = [
  {
    title: "Your Project",
    description: "Project description",
    image: "/path/to/image.jpg",
    github: "github-url",
    demo: "demo-url"
  }
]
```

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📬 Connect With Me

- 💼 [LinkedIn](https://www.linkedin.com/in/samir-singh-240157339)
- 🐙 [GitHub](https://github.com/samirsingh67)
- 📧 Email: your.email@example.com

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🙏 Acknowledgments

- Built with [Lovable](https://lovable.dev)
- Icons by [Lucide](https://lucide.dev)
- UI Components by [Radix UI](https://www.radix-ui.com)
- Styled with [Tailwind CSS](https://tailwindcss.com)

---

<div align="center">
  <p>Made with ❤️ by Samir Singh</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>
