# Task Management Application

A simple and clean frontend application built with React, Tailwind CSS, and React Testing Library. This app connects to a backend User Management + Task Tracker API.

## Features

### Part 1 - Authentication
- **Register Page**: Create new user account with email, password, and username
- **Login Page**: Sign in with email and password
- Form validation with error messages
- JWT token storage and management
- Automatic redirect after successful login

### Part 2 - Dashboard
- **User Info Display**: Shows logged-in user information
- **Task List**: Displays all tasks for normal users, or all tasks for admins
- **Admin Panel**: Admins can view all users in the system
- **Logout Functionality**: Securely log out from the application

### Part 3 - Task Management
- **Create Task**: Add new tasks with title, description, and status
- **View Tasks**: Display all user tasks in a card-based layout
- **Edit Task**: Update existing task details
- **Delete Task**: Remove tasks with confirmation
- **Status Control**: Toggle task status between pending and completed
- **Admin Privileges**: Admins see and manage all tasks

### Part 4 - Backend Integration
- REST API integration with JWT authentication
- Protected routes requiring authentication
- API error handling with meaningful error messages
- Loading states for all async operations
- Automatic token refresh on 401 errors

### Part 5 - UI/UX Features
- Clean and simple design
- Fully responsive layout (mobile, tablet, desktop)
- Proper spacing and typography
- Consistent color scheme
- Card-based layout for tasks
- Easy-to-read forms

### Part 6 - Validation & Error Handling
- Client-side form validation
- Required field validation
- Email format validation
- Password strength validation
- API error messages display
- Empty state handling for no tasks/users

### Part 7 - Testing
- Component tests using React Testing Library
- API integration tests
- Form validation tests
- User interaction tests
- At least 2 component tests and 1 integration test

## Security Features

- **JWT Token Storage**: Safely stored in localStorage
- **Protected Routes**: Routes protected with authentication check
- **Environment Variables**: API URL stored in .env file (not hardcoded)
- **Token Interceptors**: Automatic token attachment to all API requests
- **Logout on Unauthorized**: Automatic redirect to login on 401 errors

## Project Structure

```
src/
├── components/
│   ├── ProtectedRoute.js      # Route protection wrapper
│   ├── TaskList.js            # Task display component
│   ├── UserList.js            # User display component
│   └── __tests__/
│       └── TaskList.test.js    # Task list tests
├── context/
│   └── AuthContext.js         # Authentication context
├── pages/
│   ├── Login.js               # Login page
│   ├── Register.js            # Registration page
│   ├── Dashboard.js           # Main dashboard
│   ├── TaskForm.js            # Create/Edit task form
│   └── __tests__/
│       ├── Login.test.js       # Login tests
│       └── Register.test.js    # Register tests
├── utils/
│   └── api.js                 # API calls and axios config
├── App.js                     # Main app component
├── index.js                   # React entry point
└── index.css                  # Global styles

tests/
└── (Integration and E2E tests)

.env.example                # Environment variables template
.gitignore                  # Git ignore file
package.json               # Dependencies and scripts
README.md                  # This file
jest.config.js            # Jest configuration
tailwind.config.js        # Tailwind CSS configuration
postcss.config.js         # PostCSS configuration
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd task-management-app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Setup Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env and update REACT_APP_API_URL to your backend URL
   # Default: http://localhost:8000/api
   ```

## Running the Application

### Development Mode
```bash
npm start
```
- Opens app at `http://localhost:3000`
- Hot reload enabled

### Production Build
```bash
npm build
```
- Creates optimized production build in `build/` folder

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests with Coverage
```bash
npm test -- --coverage
```

### Watch Mode for Development
```bash
npm test -- --watch
```

## Usage Guide

### 1. Getting Started
- Open the app in your browser
- You'll be redirected to login if not authenticated
- Click "Register" to create a new account

### 2. Creating an Account
- Fill in username (minimum 3 characters)
- Enter valid email address
- Create password (minimum 6 characters)
- Confirm your password must match
- Click "Register"

### 3. Logging In
- Enter your email
- Enter your password
- Click "Login"
- Token is automatically saved for future requests

### 4. Dashboard Navigation
- View your information in the header
- Navigate between "Tasks" and "Users" tabs (Users tab only for admins)
- Click "Create New Task" to add a task

### 5. Managing Tasks
- **Create**: Click "Create New Task" button
- **View**: All tasks displayed as cards
- **Edit**: Click "Edit" button on any task card
- **Delete**: Click "Delete" button (requires confirmation)
- **Status**: Click "Mark Done" or "Mark Pending" to toggle status

### 6. Admin Features (Admin Users Only)
- View "Users" tab to see all registered users
- View all tasks created by any user
- Create, edit, and delete any task

### 7. Logging Out
- Click "Logout" button in top-right corner
- Redirected to login page
- Token is cleared from storage

## API Integration Notes

The app expects the following API endpoints:

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Users
- `GET /users/me` - Get current user info
- `GET /users` - Get all users (admin only)

### Tasks
- `GET /tasks` - Get user's tasks
- `GET /tasks/all` - Get all tasks (admin only)
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## Styling

The app uses **Tailwind CSS** for styling:
- Responsive utility classes
- Consistent color scheme (blue for primary, red for destructive actions)
- Mobile-first design
- Clean, minimal UI

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### API Connection Issues
- Check that backend server is running
- Verify `REACT_APP_API_URL` in .env file
- Check browser console for error messages

### Token Issues
- Clear localStorage and login again
- Check that token is being sent in Authorization header
- Verify backend accepts "Bearer {token}" format

### Tests Failing
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Jest cache: `npm test -- --clearCache`
- Ensure all mocks are properly set up

## Development Tips

1. **Add Console Logs**: Use `console.log()` to debug
2. **Check Network Tab**: Monitor API calls and responses
3. **React DevTools**: Install browser extension for component debugging
4. **Hot Reload**: Changes automatically reload during development
5. **Error Boundaries**: App handles errors gracefully

## Performance Optimizations

- Component lazy loading with React.lazy (future enhancement)
- Memoization of components (future enhancement)
- API call caching (future enhancement)

## Future Enhancements

- [ ] Task categories/tags
- [ ] Task priorities
- [ ] Task due dates
- [ ] Task search and filter
- [ ] User profile editing
- [ ] Dark mode
- [ ] Notifications
- [ ] Pagination for large lists

## Submission Checklist

- ✅ Project pushed to GitHub
- ✅ README with setup and run instructions
- ✅ All requirements implemented
- ✅ Form validation included
- ✅ Tests added (2+ component tests, 1+ integration test)
- ✅ No hardcoded API URLs
- ✅ Environment variables for configuration
- ✅ Clean code and proper file organization
- ✅ Mobile responsive design
- ✅ JWT token handling
- ✅ Protected routes implemented
- ✅ Error handling and loading states

## Support

For any issues or questions:
1. Check the troubleshooting section
2. Review the console for error messages
3. Verify API backend is running correctly
4. Ensure all dependencies are installed

## License

This project is created as a hiring assignment. All rights reserved.

---

**Application Created**: 2024
**Technology Stack**: React 18 + Tailwind CSS + React Router + Axios
**Testing**: React Testing Library + Jest
