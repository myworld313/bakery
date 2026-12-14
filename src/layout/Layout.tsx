import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CartDrawer from '../components/CartDrawer'
import CartProvider from '../cart/CartProvider'

function Layout() {
  return (
    <CartProvider>
      <div className="flex min-h-svh flex-col">
        <Navbar />
        <main className="flex flex-1 flex-col gap-(--section-gap) pb-(--section-gap)">
          <Outlet />
        </main>
        <Footer />
      </div>
      <CartDrawer />
    </CartProvider>
  )
}

export default Layout
