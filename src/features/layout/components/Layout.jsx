import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

// The frame around every page: navbar on top, page content in the middle, footer at the bottom.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
