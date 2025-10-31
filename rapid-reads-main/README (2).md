# 📰 News Feed App

A modern, responsive news aggregator built with React.js, TypeScript, and Tailwind CSS. Stay updated with the latest news from around the world with category filters, search functionality, and dark mode support.

![News Feed App](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features Showcase

### 🎯 **Works Out of the Box**
- No API key required to test - includes rich demo data
- All features functional with sample news articles
- Add real API key anytime for live news

### 🔍 **Smart Search**
- Type keywords to find relevant articles
- Works across all categories and sources

### 📑 **Category Filters**
- 7 categories: General, Technology, Business, Sports, Health, Entertainment, Science
- One-click category switching

### 🌓 **Theme Toggle**
- Beautiful dark and light modes
- Smooth transitions with saved preference

### 📱 **Fully Responsive**
- Optimized for mobile, tablet, and desktop
- Modern card-based layout

### ♾️ **Infinite Scroll**
- Pagination with "Load More" button
- Seamless article loading

### ⚡ **Fast Performance**
- Built with Vite for instant updates
- Optimized bundle size

### 🎨 **Modern Design**
- Professional news card layout
- Smooth hover animations
- Clean typography

### 🔄 **Live Updates**
- Real-time news when API key configured
- Demo mode with realistic sample data

## 🚀 Live Demo

**Live App:** [View Deployment](#) _(Add your Vercel/Netlify link here)_

**GitHub Repository:** [https://github.com/AASHIF2004/news-feed-app](https://github.com/AASHIF2004)

## 🛠️ Tech Stack

- **Frontend Framework:** React 18.3.1
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **State Management:** TanStack Query (React Query)
- **Icons:** Lucide React
- **Routing:** React Router DOM
- **Theme:** next-themes
- **News API:** GNews.io

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn
- Git

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/AASHIF2004/news-feed-app.git
cd news-feed-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Key (Optional - App works with demo data)

The app includes comprehensive demo data and works immediately. To get live news:

1. Visit [GNews.io](https://gnews.io/)
2. Sign up for a free account (100 requests/day)
3. Get your API key from the dashboard
4. Open `src/lib/newsApi.ts` and replace:

```typescript
const API_KEY = "YOUR_GNEWS_API_KEY_HERE"; // Replace with your actual key
```

**Note:** If you skip this step, the app will use built-in demo data with all features working perfectly!

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:8080`

## 📦 Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Vercel will automatically detect Vite
5. Click Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Visit [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click Deploy

## 📖 Usage

### Search News
1. Type keywords in the search bar
2. Press Enter or click search
3. Articles matching your query will appear

### Filter by Category
1. Click on any category badge (Technology, Business, etc.)
2. News articles from that category will load

### Dark Mode
1. Click the sun/moon icon in the top right
2. Theme preference is saved automatically

### Load More Articles
1. Scroll to the bottom
2. Click "Load More Articles" button
3. More articles will be appended

## 🎨 Customization

### Change Colors

Edit `src/index.css` to customize the color scheme:

```css
:root {
  --primary: 221 83% 53%;    /* Main blue color */
  --accent: 14 90% 53%;      /* Orange accent */
  /* Add more custom colors */
}
```

### Modify Categories

Edit `src/components/CategoryFilter.tsx`:

```typescript
const categories = [
  { id: "your-category", label: "Your Category", icon: "🎯" },
  // Add more categories
];
```

## 🐛 Troubleshooting

### API Key Issues
- Make sure you've replaced `YOUR_GNEWS_API_KEY_HERE` with your actual key
- Check that your API key is active on GNews.io
- Free tier has 100 requests/day limit

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
```bash
# Kill process on port 8080
npx kill-port 8080
# Or use a different port
npm run dev -- --port 3000
```

## 📝 Project Structure

```
news-feed-app/
├── src/
│   ├── components/           # React components
│   │   ├── ui/              # shadcn UI components
│   │   ├── CategoryFilter.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── NewsCard.tsx
│   │   ├── SearchBar.tsx
│   │   └── ThemeToggle.tsx
│   ├── lib/
│   │   ├── newsApi.ts       # API integration
│   │   └── utils.ts         # Utility functions
│   ├── pages/
│   │   ├── Index.tsx        # Main page
│   │   └── NotFound.tsx     # 404 page
│   ├── App.tsx              # App component
│   ├── index.css            # Global styles
│   └── main.tsx             # Entry point
├── public/                  # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript config
└── vite.config.ts          # Vite configuration
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**AASHIF2004**
- GitHub: [@AASHIF2004](https://github.com/AASHIF2004)

## 🙏 Acknowledgments

- [GNews API](https://gnews.io/) for providing news data
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Lucide](https://lucide.dev/) for icons
- [Tailwind CSS](https://tailwindcss.com/) for styling

## 📞 Support

If you have any questions or run into issues, please:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Open an issue on GitHub
3. Contact: [Your Email] (optional)

---

Made with ❤️ by AASHIF2004
