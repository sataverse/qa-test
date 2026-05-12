import { useNavigate } from 'react-router-dom'
import { logout, getLoggedInUser } from '../api/auth'
import './MainPage.css'

function MainPage() {
  const navigate = useNavigate()
  const user = getLoggedInUser()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="main-container">
      <div className="main-box">
        <h1 className="main-greeting">안녕하세요 {user?.id}님</h1>
        <button className="logout-button" onClick={handleLogout}>
          로그아웃
        </button>
      </div>
    </div>
  )
}

export default MainPage
