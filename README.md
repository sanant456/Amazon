# 📸 Image Storage App

A clean and minimalist image storage application built with React, TypeScript, and Vite. Upload images, view them in a beautiful gallery, and manage your media files with ease.

## ✨ Features

- **📤 Upload Images** - Click to upload images to your local gallery
- **🖼️ Gallery View** - Display all images in a responsive grid
- **🗑️ Delete Images** - Remove images with one click
- **💾 Persistent Storage** - Images persist across browser refreshes
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **⚫ Clean UI** - Minimalist black and white design

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed

### Installation
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## 📖 How to Use

### Upload Images
1. Click the **Upload** tab
2. Click the upload area to select an image
3. Image displays in gallery after upload
4. Auto-redirects to gallery view

### View Gallery
1. Click the **Gallery** tab
2. See all your uploaded images
3. Gallery counter shows total images

### Delete Images
1. Hover over any image in gallery
2. Click the delete button (×)
3. Image is removed instantly
4. Counter updates automatically

### Persistence
- Images are saved to browser's localStorage
- They persist across page refreshes
- Clear browser cache to remove all images

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Upload.tsx       # Upload component
│   └── Gallery.tsx      # Gallery display
├── styles/
│   ├── App.css         # Main styles
│   ├── Upload.css      # Upload styles
│   └── Gallery.css     # Gallery styles
├── App.tsx             # Main app with tabs
├── index.css           # Global styles
└── main.tsx            # Entry point
```

## 🎨 Design

- **Color Scheme**: Black and white
- **Typography**: System fonts
- **Layout**: Responsive grid
- **Interactions**: Smooth animations and transitions

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📦 Dependencies

- **React 19.2** - UI framework
- **React DOM 19.2** - DOM rendering
- **TypeScript 5.9** - Type safety
- **Vite 7.2** - Build tool and dev server

## 🚀 Building for Production

```bash
npm run build
```

The optimized build is created in the `dist/` folder, ready to deploy.

## 📱 Responsive Breakpoints

- **Desktop** (1920px+): 3+ column grid
- **Tablet** (768px): 2 column grid
- **Mobile** (375px): 1 column grid

## 🌐 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers

## 💡 How It Works

1. **Upload**: Images are read as data URLs and stored in localStorage
2. **Gallery**: Images are loaded from localStorage and displayed in a grid
3. **Delete**: Images are removed from localStorage and re-rendered
4. **Persistence**: localStorage persists across browser sessions

## 🔄 Optional: Cloudinary Integration

To upload images to Cloudinary cloud storage instead of local storage:

1. Create a Cloudinary account at https://cloudinary.com
2. Create an unsigned upload preset in Settings > Upload > Upload Presets
3. Update `src/components/Upload.tsx` with your Cloud Name
4. The app will automatically use Cloudinary if available

See the component for more details on cloud integration.

## 📄 License

MIT License - feel free to use and modify as needed.

---

**Enjoy managing your images!** 📸✨
