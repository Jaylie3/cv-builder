# CV Builder Application

A fully functional CV (Resume) Builder application built with React and Vite. Create, edit, and download your professional CV with ease.

## ✨ Features

### Core Features
- **General Information Section**: Add personal details (name, email, phone)
- **Education Section**: Add multiple education entries
- **Experience Section**: Add multiple work experience entries
- **Live Preview**: Real-time CV preview as you type
- **Edit Mode**: Toggle between form and display views

### Bonus Features
- **Multiple Entries**: Add unlimited education and experience entries
- **PDF Download**: Export your CV as a PDF file
- **Dark Mode**: Toggle between light and dark themes
- **Smooth Animations**: Transition effects when switching modes
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd cv-builder
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 🌐 Deployment

### Deploy to Netlify

1. Build your project:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

Or use the Netlify web interface:
- Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Cloudflare Pages

1. Build your project:
```bash
npm run build
```

2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Connect your GitHub repository
4. Set build command: `npm run build`
5. Set build output directory: `dist`
6. Deploy!

## 🛠️ Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **html2pdf.js** - PDF generation
- **CSS3** - Styling with animations and transitions

## 📁 Project Structure

```
cv-builder/
├── src/
│   ├── components/
│   │   ├── GeneralInfo.jsx
│   │   ├── Education.jsx
│   │   └── Experience.jsx
│   ├── styles/
│   │   ├── App.css
│   │   ├── GeneralInfo.css
│   │   ├── Education.css
│   │   └── Experience.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
└── README.md
```

## 🎨 Features Breakdown

### General Information
- Full Name input
- Email input with validation
- Phone Number input
- Submit/Edit toggle functionality

### Education
- School Name
- Title of Study
- Date of Study
- Add multiple entries
- Delete individual entries
- Submit/Edit toggle

### Experience
- Company Name
- Position Title
- Main Responsibilities (textarea)
- Date From and Date Until
- Add multiple entries
- Delete individual entries
- Submit/Edit toggle

### CV Preview
- Real-time preview of all entered information
- Professional formatting
- Responsive layout
- PDF download button

## 🎯 Usage

1. **Fill in General Information**: Enter your name, email, and phone number, then click Submit
2. **Add Education**: Enter your education details and click "Add Education". Repeat for multiple entries, then click "Done"
3. **Add Experience**: Enter your work experience and click "Add Experience". Repeat for multiple entries, then click "Done"
4. **Preview**: View your CV in real-time on the right side
5. **Edit**: Click "Edit" on any section to modify information
6. **Download**: Click "Download as PDF" to save your CV
7. **Dark Mode**: Toggle the theme using the moon/sun icon in the header

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ using React and Vite
