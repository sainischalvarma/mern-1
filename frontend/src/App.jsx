import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import LoginPage from './Pages/LoginPage/LoginPage';
import {ProfilePage} from './Pages/profile/ProfilePage';
import './index.css';
import PrivateRoute from './Components/PrivateRoute/PrivateRoute';
import { HeaderMegaMenu } from './Components/Navbar/HeaderMegaMenu';
import UrlShortner from './Pages/UrlShortner/UrlShortner';
import UrlHistory from './Pages/UrlHistory/UrlHistory';


function App() {
  return (
    <Router>
        <HeaderMegaMenu/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/login' element={<LoginPage/>} />
             <Route path='/profile' element={<ProfilePage/>} />
            <Route element={<PrivateRoute/>}>
            <Route path='/UrlShortner' element={<UrlShortner/>} />
            <Route path='/UrlHistory' element={<UrlHistory/>} />

            </Route>
        </Routes>
    </Router>
  )
}

export default App
