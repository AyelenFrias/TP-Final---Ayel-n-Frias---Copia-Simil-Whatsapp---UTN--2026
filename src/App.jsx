import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './Screens/Home/Home.jsx'
import Login from './Screens/Login/Login.jsx'
import Principal from './Screens/Principal/Principal.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/chats/:contactoId?" element={<Principal />} />

      </Routes>
    </BrowserRouter>
  )
}