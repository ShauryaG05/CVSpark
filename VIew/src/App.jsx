import { BrowserRouter, Routes, Route} from "react-router-dom"

import Register from "./features/Auth/pages/Register"
import Login from "./features/Auth/pages/Login"

function App(){

  return(
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/auth/signup" element= <Register/> />
          <Route path="/auth/login" element= <Login/> />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;