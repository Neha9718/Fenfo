import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.scss'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Home from './pages/Home/Index'
import Signup from './pages/Signup/Index';
import Login from './pages/Login/Index';
import Reset from './pages/Reset/Index';
import Forget from './pages/Forget/Index';
import VendorsDetails from './pages/VendorsDetails/Index';
import CustomerDetails from './pages/CustomerDetails/Index';
import FenceDetail from './pages/FenceDetail/Index';
import BrandDetails from './pages/BrandDetails/Index';
import GatesDetail from './pages/GatesDetail/Index';
import Dashboard from './pages/Dashboard/Index';
import Estimate from './pages/Estimate/Index';
// import Header from './component/Header';
import Footer from './component/Footer';
function App() {
  const location = useLocation();
  const hideFooterPaths = ['/vendorsdetails', '/customerdetails' , '/fencedetail' , '/estimate' , '/gatesdetail' , '/branddetails', '/dashboard'];
  const currentPath = location.pathname.toLowerCase();
  const hideFooter = hideFooterPaths.includes(currentPath);
  return (
    <>
      {/* <Header /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/vendorsDetails" element={<VendorsDetails />} />
        <Route path="/fenceDetail" element={<FenceDetail />} />
        <Route path="/gatesDetail" element={<GatesDetail />} />
        <Route path="/brandDetails" element={<BrandDetails />} />
        <Route path="/customerDetails" element={<CustomerDetails />} />
        <Route path="/estimate" element={<Estimate />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forget" element={<Forget />} />
        <Route path="/reset" element={<Reset />} />
      </Routes>
      {!hideFooter && <Footer />}
    </>
  );
}
export default App
