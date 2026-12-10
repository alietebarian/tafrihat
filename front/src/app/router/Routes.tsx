import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayoute from '../layout/MainLayoute'
import HomePage from '../../pages/HomePage'

export default function AppRoutes() {
    return (
        <Routes>
            {/* main layout */}
            <Route element={<MainLayoute />}>
                <Route path='/' element={<HomePage />} />
            </Route>
        </Routes>
    )
}
