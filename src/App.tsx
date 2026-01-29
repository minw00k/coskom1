import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import AiReport from './pages/AiReport'
import RiskSimulation from './pages/RiskSimulation'
import TradeHistory from './pages/TradeHistory'
import Timeline from './pages/Timeline'
import StockRiskSettings from './pages/StockRiskSettings'
import NotificationSettings from './pages/NotificationSettings'
import EmergencyAlert from './pages/EmergencyAlert'
import LockScreenAlert from './pages/LockScreenAlert'
import OrderComplete from './pages/OrderComplete'
import SellOrderSheet from './pages/SellOrderSheet'
import BuyOrderSheet from './pages/BuyOrderSheet'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background-dark">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/report/:symbol?" element={<AiReport />} />
          <Route path="/risk-simulation" element={<RiskSimulation />} />
          <Route path="/history" element={<TradeHistory />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/stock-risk" element={<StockRiskSettings />} />
          <Route path="/notification-settings" element={<NotificationSettings />} />
          <Route path="/emergency-alert" element={<EmergencyAlert />} />
          <Route path="/lock-alert" element={<LockScreenAlert />} />
          <Route path="/order-complete" element={<OrderComplete />} />
          <Route path="/sell-order" element={<SellOrderSheet />} />
          <Route path="/buy-order" element={<BuyOrderSheet />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
