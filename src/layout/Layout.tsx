import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col gap-(--section-gap) pb-(--section-gap)">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
