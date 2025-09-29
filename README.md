# Library Management System

A modern, responsive React-based Library Management System with a sleek black, green, and white theme.

## Features

### Authentication
- **Login**: Username and password authentication
- **Register**: Create new accounts with email, username, and password
- **Role-based Access**: Separate dashboards for Admin and Student users

### Admin Features
- **Dashboard**: Overview of library statistics and recent activities
- **Add Books**: Add new books to the library inventory
- **Manage Books**: View and edit existing books (coming soon)
- **Borrowed Books**: Track all borrowed books and manage returns
- **User Management**: Manage student accounts (coming soon)

### Student Features
- **Dashboard**: Personal overview of borrowed books and recommendations
- **Browse Books**: Search and discover available books (coming soon)
- **My Books**: View currently borrowed books (coming soon)
- **Borrowing History**: Complete history of all borrowed books
- **Profile**: Manage personal account settings (coming soon)

## Technology Stack

- **Frontend**: React 18 with Vite
- **Styling**: Custom CSS with utility classes (Tailwind-inspired)
- **State Management**: React Context API
- **Icons**: Unicode emojis for simplicity
- **Design**: Responsive design with mobile-first approach

## Color Theme

- **Primary Black**: #000000
- **Primary Green**: #00ff7f
- **Pure White**: #ffffff
- **Gray Variants**: Multiple shades for UI elements

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd LM
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Demo Credentials

**Admin Access:**
- Username: `admin`
- Password: `admin123`

**Student Access:**
- Username: `student`
- Password: `student123`

## Project Structure

```
src/
├── components/
│   ├── Admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── AddBook.jsx
│   │   └── BorrowedBooks.jsx
│   ├── Auth/
│   │   ├── AuthPage.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── Dashboard/
│   │   └── Dashboard.jsx
│   ├── Layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Sidebar.jsx
│   └── Student/
│       ├── StudentDashboard.jsx
│       └── BorrowingHistory.jsx
├── context/
│   └── AuthContext.jsx
├── styles/
│   └── globals.css
├── App.jsx
└── main.jsx
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Development

- Book search and filtering
- Real book borrowing system
- User management for admins
- Email notifications
- Fine calculation system
- Book reservation system
- Advanced reporting
- API integration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Future Enhancements

- Integration with backend API
- Real-time notifications
- Advanced search filters
- Book recommendation engine
- Mobile app version
- Barcode scanning
- Digital book management
- Integration with external library systems+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
