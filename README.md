# 📚 Educational Webinars & Workshops Platform

A responsive React/Vite application that connects learners with live and recorded webinars, workshops, and learning resources. The platform supports two roles—**participants** and **administrators**—and offers intuitive browsing, registration, calendar tracking, discussion, and content management features.

---

## ✨ Key Features

### 👥 Participant Features
- **Browse Webinars** – Search and filter upcoming and past events by topic, speaker, or date
- **Save Favorites** – Bookmark webinars for later
- **Register & Attend** – Sign up for live sessions and access them when they start
- **Live Session Access** – Join ongoing webinars straight from the platform
- **Certificates** – Download certificates after completion
- **Discussion Board** – Ask questions and engage with other learners
- **Calendar & Progress** – View your schedule and track attendance
- **Profile Management** – Update personal information and view registrations
- **Announcements** – Stay informed with platform-wide news

### 🛠 Admin Features
- **Admin Dashboard** – Overview of users, webinars, and registrations
- **Webinar Management** – Create, edit, and delete webinar/workshop listings
- **User Management** – View and manage participant accounts
- **Registrations** – Track who has signed up for each event
- **Resource & Announcement Management** – Publish guides and news updates
- **Speaker & Sponsor Profiles** – Manage information about presenters and partners (if used)

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v14+ ([Download](https://nodejs.org/))
- **npm** v6+ (bundled with Node.js)

### Install & Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/harshith130/educational-webinars-and-workshops.git
   cd educational-webinars-and-workshops
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in your browser**
   ```
   http://localhost:3000
   ```

> 🔐 Authentication is mocked; log in with any email/password and choose the appropriate role.

---

## 📂 Project Structure

```
educational-webinars/
├── src/
│   ├── components/
│   │   └── Navbar.jsx                # Navigation component
│   ├── pages/
│   │   ├── BrowseWebinars.jsx       # List and filter webinars
│   │   ├── SavedWebinars.jsx        # User bookmarks
│   │   ├── LiveSession.jsx          # Join live events
│   │   ├── CertificatePage.jsx      # Download certificates
│   │   ├── DiscussionBoard.jsx      # Forum for learners
│   │   ├── Calendar.jsx             # User schedule
│   │   ├── UserDashboard.jsx        # Participant homepage
│   │   ├── AdminDashboard.jsx       # Admin overview
│   │   ├── AdminWebinars.jsx        # Manage webinars/workshops
│   │   ├── AdminUsers.jsx           # Manage participants
│   │   ├── AdminRegistrations.jsx   # View registrations
│   │   ├── AdminResources.jsx       # Manage learning resources
│   │   ├── AdminAnnouncements.jsx   # Publish news
│   │   ├── ...other supporting pages
│   ├── services/                    # Mock data services (webinars, users, etc.)
│   ├── context/                     # React contexts (auth, theme, toast)
│   └── styles/                      # CSS modules
├── public/
│   └── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🎯 Usage Guide

### Participants

1. **Sign up / log in** selecting the "User" role.
2. **Browse upcoming webinars** from the home or webinars page.
3. **Save or register** for sessions that interest you.
4. **Join live sessions** when the event starts from your dashboard.
5. **Check the calendar** for upcoming events and track progress.
6. **Download certificates** for completed workshops.
7. **Post on the discussion board** to ask questions or share feedback.
8. **Update your profile** and review your registration history.

### Administrators

1. **Log in as admin** using any credentials and choose the "Admin" role.
2. **Access the admin dashboard** to monitor platform activity.
3. **Create, edit, or remove webinars** in the Admin Webinars section.
4. **Manage users and registrations** through the respective pages.
5. **Publish announcements and resources** to keep participants informed.

---

## 🔗 Routes

| Route                    | Purpose                    | Role     |
|--------------------------|----------------------------|----------|
| `/`                      | Login / Home               | Public   |
| `/signup`                | Registration               | Public   |
| `/user/dashboard`        | Participant dashboard      | User     |
| `/user/webinars`         | Browse webinars            | User     |
| `/user/saved`            | Saved webinars             | User     |
| `/user/calendar`         | Calendar view              | User     |
| `/user/live`             | Live session access        | User     |
| `/user/certificate`      | Certificates page          | User     |
| `/user/discussion`       | Discussion board           | User     |
| `/admin/dashboard`       | Admin overview             | Admin    |
| `/admin/webinars`        | Manage webinars            | Admin    |
| `/admin/users`           | User management            | Admin    |
| `/admin/registrations`   | Registrations list         | Admin    |
| `/admin/resources`       | Manage resources           | Admin    |
| `/admin/announcements`   | Announcements              | Admin    |

---

## 💡 Technology Stack

| Technology           | Purpose                               |
|----------------------|---------------------------------------|
| **React 18**         | UI library & component framework      |
| **React Router v6**  | Client-side routing                   |
| **Vite**             | Development server & build tool       |
| **CSS3**             | Styling                               |
| **JavaScript (ES6+)**| Application logic                     |

---

## 📦 Available Commands

```bash
# Start development server (port 3000)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 🎨 Design System

### Colors
- **Primary:** `#667eea` (Purple)
- **Secondary:** `#764ba2` (Dark Purple)
- **Success:** `#51cf66` (Green)
- **Danger:** `#ff6b6b` (Red)
- **Background:** `#f5f5f5` (Light Gray)

### Design Features
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Modern gradient theme
- ✅ Smooth hover effects & transitions
- ✅ Card-based layout
- ✅ Modal dialogs for detailed views
- ✅ Status badges & indicators
- ✅ Accessibility-friendly

---

## 🔧 Customization Guide

### Changing Colors
Edit the color variables in `src/index.css` and `src/App.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #51cf66;
  --danger-color: #ff6b6b;
}
```

### Adding Career Data
Edit `src/pages/CareerPaths.jsx` to add more career options with details like salary, skills, and growth potential.

### Customizing Counselor List
Modify `src/pages/CounsellorList.jsx` to change specializations, ratings, or availability.

### Updating Resources
Edit `src/pages/AdminResources.jsx` to add new resource categories and guides.

---

## 📝 Important Notes

⚠️ **Demo Application:**
- Data is NOT persistent (refreshing the page resets all data)
- Authentication is mock-based for demonstration
- All data stored in component state only

🔌 **To Add Backend Integration:**
- Replace mock API calls with real endpoints
- Implement proper authentication (JWT/OAuth)
- Add database for persistent storage (MongoDB, PostgreSQL, etc.)
- Use environment variables for API URLs

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Use a different port
npx vite --port 3001
```

### Dependencies Not Installed
```bash
# Clear npm cache and reinstall
npm cache clean --force
npm install
```

### Hot Reload Not Working
- Ensure Vite dev server is running
- Check browser console for errors
- Try refreshing the page

---

## 🤝 Contributing

Contributions are welcome! To contribute:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.

---

## 📧 Support

For issues, questions, or suggestions, please open an issue on the repository.

---

**Made with ❤️ for Career Guidance & Student Success**
