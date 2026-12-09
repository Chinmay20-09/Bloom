import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout'
import { HomePage } from '../pages/Home/HomePage'
import { JournalPage } from '../pages/Journal/JournalPage'
import { MoodPage } from '../pages/Mood/MoodPage'
import { HabitsPage } from '../pages/Habits/HabitsPage'
import { WellnessPage } from '../pages/Wellness/WellnessPage'
import { InsightsPage } from '../pages/Insights/InsightsPage'
import { ProfilePage } from '../pages/Profile/ProfilePage'
import { BloomAIPage } from '../pages/BloomAI/BloomAIPage'
import { MyGrowthPage } from '../pages/MyGrowth/MyGrowthPage'
import { LoginPage, RegisterPage } from '../pages/Auth/AuthPages'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="mood" element={<MoodPage />} />
        <Route path="habits" element={<HabitsPage />} />
        <Route path="wellness" element={<WellnessPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="bloom" element={<BloomAIPage />} />
        <Route path="growth" element={<MyGrowthPage />} />
      </Route>
      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
