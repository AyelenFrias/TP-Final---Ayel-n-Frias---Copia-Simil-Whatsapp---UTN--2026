import { BrowserRouter, Outlet, Route, Routes } from 'react-router'
import { ChatProvider } from './Context/ChatProvider.jsx'
import { AuthProvider } from './Context/AuthProvider.jsx'
import EmptyChatState from './Components/EmptyChatState/EmptyChatState.jsx'
import PerfilUsuario from './Components/PerfilUsuario/PerfilUsuario.jsx'
import ChatRoute from './Routes/ChatRoute.jsx'
import ProtectedRoute from './Routes/ProtectedRoute.jsx'
import Home from './Screens/Home/Home.jsx'
import Login from './Screens/Login/Login.jsx'
import NotFoundScreen from './Screens/NotFoundScreen/NotFoundScreen.jsx'
import Principal from './Screens/Principal/Principal.jsx'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route
              element={
                <ChatProvider>
                  <Outlet />
                </ChatProvider>
              }
            >
              <Route path="/chats" element={<Principal />}>
                <Route index element={<EmptyChatState />} />
                <Route path=":contactoId" element={<ChatRoute />} />
                <Route path="perfil" element={<PerfilUsuario />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<NotFoundScreen />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
