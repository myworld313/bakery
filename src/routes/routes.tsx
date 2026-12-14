import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Layout from '../layout/Layout'
import Home from '../pages/Home'
import OrderSuccess from '../pages/OrderSuccess'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Navigate replace to="/#about" />} />
          <Route path="/contact" element={<Navigate replace to="/#contact" />} />
          <Route path="/order/success" element={<OrderSuccess />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
