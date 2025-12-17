
 import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Users from "./pages/Users.jsx";
import Transactions from "./pages/Transactions.jsx";
import BankLink from "./pages/BankLink.jsx"; 
import Settings from "./pages/Settings.jsx";
import PendingRequests from"./pages/PendingRequests.jsx";
import Notifications from "./pages/Notifications.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Wallet from "./pages/Wallet.jsx";
import Navbar from "./components/Navbar.jsx";
import "./index.css";
function DashboardLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Navbar />
        {children}
      </div>
    </div>
  );
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
    <Route path="/users" element={
    <DashboardLayout>
    <Users />
    </DashboardLayout>
    } />
    <Route path="/transactions" element={
    <DashboardLayout>
    <Transactions />
    </DashboardLayout>
    } />
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={
          <DashboardLayout>
            <Home />
          </DashboardLayout>
        } />

        <Route path="/BankLink" element={
          <DashboardLayout>
            <BankLink />
          </DashboardLayout>
        } />


<Route path="/Wallet" element={
          <DashboardLayout>
            <Wallet />
          </DashboardLayout>
        } />
    <Route
    path="/PendingRequests"
    element={
    <DashboardLayout>
      <PendingRequests />
    </DashboardLayout>
   }
  />
        <Route path="/Notifications" element={
          <DashboardLayout>
            <Notifications/>
          </DashboardLayout>
        }/>
         
        <Route path="/settings" element={
          <DashboardLayout>
            <Settings />
          </DashboardLayout>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
