import logo from './logo.svg';
import './App.css';
import { initializeApp } from 'firebase/app';
import Registration from './Components/auth/Registration';
import LandingPage from './Components/LandingPage/LandingPage';

function App() {
  return (
    <Registration />
    //<LandingPage />
  );
}

export default App;
