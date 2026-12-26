import { Route, Routes } from 'react-router-dom'
import MainLayoute from '../layout/MainLayoute'
import HomePage from '../../pages/HomePage'
import LoginPage from '../../pages/LoginPage'
import RegisterPage from '../../pages/RegisterPage'
import AuthLayout from '../layout/AuthLayout'
import ProtectedRootes from './ProtectedRootes'
import Profile from '../../pages/Profile'
import CategoryDetails from '../../pages/CategoryDetails'
import ProductDetails from '../../pages/ProductDetails'
import ComplexDetails from '../../pages/ComplexDetails'
import PdoructsPage from '../../pages/PdoructsPage'
import ContactPage from '../../pages/ContactPage'
import Basket from '../../pages/Basket'

export default function AppRoutes() {
    return (
        <Routes>
            {/* main layout */}
            <Route element={<MainLayoute />}>
                <Route path='/' element={<HomePage />} />
                <Route path='/categories/:categoryId' element={<CategoryDetails />} />
                <Route path='/products/:productId' element={<ProductDetails />} />
                <Route path='/complex/:complexId' element={<ComplexDetails />} />
                <Route path='/products' element={<PdoructsPage />} />
                <Route path='/contact' element={<ContactPage />} />

                {/* private routes */}
                <Route element={<ProtectedRootes />}>
                    <Route path="/basket" element={<Basket />} />
                    <Route path='/profile' element={<Profile />} />
                </Route>

            </Route>

            {/* Authentication */}
            <Route element={<AuthLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Route>

        </Routes>
    )
}
