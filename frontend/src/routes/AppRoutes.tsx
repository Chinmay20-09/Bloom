import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout'
import { BloomAIPage } from '../pages/BloomAI/BloomAIPage'
import { NotFoundPage } from '../pages/NotFound/NotFoundPage'
import { LoginPage, RegisterPage } from '../pages/Auth/AuthPages'
import { APP_ROUTES } from '../config/routes'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {APP_ROUTES.map(route =>
          route.path === '/'
            ? <Route key={route.path} index element={route.element} />
            : <Route key={route.path} path={route.path} element={route.element} />,
        )}
        <Route path="bloom" element={<BloomAIPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
    </Routes>
  )
}
