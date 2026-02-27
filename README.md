# React Todo App with Drag and Drop

A modern React todo application featuring drag-and-drop functionality between active and completed task columns, with toast notifications for user feedback.

## Features

- ✅ **Add new todos** - Simple input form to add tasks
- 🎯 **Drag and drop** - Move tasks between active and completed columns
- 🔔 **Toast notifications** - Visual feedback when tasks are moved or deleted
- 🗑️ **Delete tasks** - Remove tasks from either column
- 📱 **Responsive design** - Works on desktop and mobile devices
- 🎨 **Modern UI** - Clean, intuitive interface with smooth animations

## Tech Stack

- **React 18** - Latest React with functional components and hooks
- **react-beautiful-dnd** - Smooth drag-and-drop functionality
- **react-hot-toast** - Beautiful toast notifications
- **CSS Grid & Flexbox** - Responsive layout
- **Modern CSS** - Clean styling with hover effects and transitions

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd kimi-venus-todo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Add a new task**: Type your task in the input field and click "Add" or press Enter
2. **Complete a task**: Drag any task from the "Active Tasks" column to the "Completed Tasks" column
3. **Reactivate a task**: Drag any completed task back to the "Active Tasks" column
4. **Delete a task**: Click the × button on any task to remove it permanently

## Project Structure

```
src/
├── App.js          # Main application component
├── App.css         # Application styles
├── index.js        # Entry point
├── index.css       # Global styles
└── ...
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Browser Support

This app supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning or commercial purposes.