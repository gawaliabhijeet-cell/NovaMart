import React from 'react'
import {Navbar, Footer,ProductCard} from './components/index'
import {AddProduct,AdminDashboard,AdminOrders,AdminProducts,AdminUser,EditProduct} from './admin/index'

function App() {
  return (
   <Router>
    <Navbar/>
    <Routes>
      Route path='/' element={<Home/>}
    </Routes>
    <Footer/>
   </Router>
  )
}

export default App
