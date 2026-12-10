import { Route, Routes } from 'react-router-dom'
import MainLayoute from '../layout/MainLayoute'
import HomePage from '../../pages/HomePage'
import LoginPage from '../../pages/LoginPage'
import RegisterPage from '../../pages/RegisterPage'
import AuthLayout from '../layout/AuthLayout'

export default function AppRoutes() {
    return (
        <Routes>
            {/* main layout */}
            <Route element={<MainLayoute />}>
                <Route path='/' element={<HomePage />} />
            </Route>

            {/* Authentication */}
            <Route element={<AuthLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Route>
        </Routes>
    )
}
