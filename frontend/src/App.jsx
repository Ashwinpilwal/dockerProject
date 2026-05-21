import {Navigate, Route, Routes} from 'react-router-dom' 
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from "./pages/Signup";
// import RefreshHandler from "./RefreshHandler";
import './App.css'

function App() {

  // const[isAuthenticated, setIsAuthenticated] = useState(false);

  // const PrivateRoute = ({ element }) => {   //Private Routung
  //   return isAuthenticated ? element : <Navigate to="/login"/>
  // }

  return (
    <div className="App">
        {/* <RefreshHandler setIsAuthenticated = {setIsAuthenticated}/>  */}
        <Routes>
          <Route path='/' element={<Navigate to="/login"/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/home' element={<Home/>}/>
          {/* <Route path='/home' element={<PrivateRoute element = {<Home/>}/>}/> */}
        </Routes>
    </div>
  );
}

export default App;
