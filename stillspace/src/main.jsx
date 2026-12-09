import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout.jsx'
import Overview from './pages/Overview.jsx'
import Habits from './pages/Habits.jsx'
import Insights from './pages/Insights.jsx'
import MoodTracker from './pages/MoodTracker.jsx'
import MyJournal from './pages/MyJournal.jsx'
import Settings from './pages/Settings.jsx'
import Wellness from './pages/Wellness.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Overview /> },
      { path: 'habits', element: <Habits /> },
      { path: 'insights', element: <Insights /> },
      { path: 'mood-tracker', element: <MoodTracker /> },
      { path: 'my-journal', element: <MyJournal /> },
      { path: 'settings', element: <Settings /> },
      { path: 'wellness', element: <Wellness /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)