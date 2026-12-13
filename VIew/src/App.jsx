import { BrowserRouter, Routes, Route} from "react-router-dom"
import { AuthProvider } from "./features/Auth/auth.context"

import Register from "./features/Auth/pages/Register"
import Login from "./features/Auth/pages/Login"

function App(){

  return(
    <>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/login" element={<Login />} />
        </Routes>
      </BrowserRouter>

    </AuthProvider>
      
    </>
  )
}

export default App;