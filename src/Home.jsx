import { useLocation, useNavigate } from "react-router-dom"
import userPhoto from './assets/userPhoto.jpg'

const Home = () => {
  const location = useLocation();
  const state = location.state;
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('auth');
    navigate('/auth/login');
  }

  return (
    <>
      {state &&
        <div id="welcome">
          <h2>Welcome to <br /><span className="highlight">Unstop</span></h2>
          <div className="profile-card">
            <img src={userPhoto} alt="" />
            <h2 className="username">{state.username}</h2>
            <p>{state.email}</p>
            <p>Female</p>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      }
    </>
  )
}

export default Home