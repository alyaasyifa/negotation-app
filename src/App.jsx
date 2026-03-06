import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Negotation from "./pages/Nego"
import Stufing from "./pages/Stufing"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/negotation" element={<Negotation />} />
        <Route path="/stufing" element={<Stufing />} />
      </Routes>
    </BrowserRouter>
  )
}
