import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

export default function MainLayoute() {
  return (
      <div className="min-h-screen flex flex-col">
          <Header />

          <main className="flex-1">
              <div className="page">
                  <Outlet />
              </div>
          </main>

          <Footer />
      </div>
  )
}
