import { BrowserRouter, Routes, Route} from "react-router-dom"
import { AuthProvider } from "./features/Auth/auth.context"
import Protected from "./features/Auth/components/Protected"

import Register from "./features/Auth/pages/Register"
import Login from "./features/Auth/pages/Login"
import HomePage from "./features/Home/Pages/HomePage"

function App(){

  return(
    <>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/login" element={<Login />} />

          {/* Protected routes: add new ones inside this group */}
          <Route element={<Protected />}>
            <Route path="/" element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>

    </AuthProvider>
      
    </>
  )
}

export default App;
