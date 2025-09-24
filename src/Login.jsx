import { useForm } from 'react-hook-form'
import { Link, useNavigate } from "react-router-dom"
import illustration from "./assets/Illustration.png"
import { useEffect, useState } from "react"

const Login = () => {

  const { register, handleSubmit, formState: { errors } } = useForm();

  const navigate = useNavigate();

  const [showPwd, setShowPwd] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [loginResult, setLoginResult] = useState(null);

  const onSubmit = async (data) => {

    setIsLoading(true);
    setLoginResult(null);

    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          // DummyJSON expects username and password. Email can be present but is ignored by the API.
          username: data.username,
          password: data.password,
          email: data.email,
          expiresInMins: 30
        })
      });

      const responseData = await response.json();
      
      if (response.ok) {
        setLoginResult({
          success: true,
          message: 'Login successful!',
          data: responseData
        });
        // Persist auth in localStorage
        try {
          localStorage.setItem('auth', JSON.stringify({
            token: responseData.token,
            user: responseData
          }));
        } catch (_) {
          // ignore storage errors
        }
        navigate('/home', { state: {username: data.username, email: data.email  }});
      } else {
        setLoginResult({
          success: false,
          message: responseData.message || 'Login failed. Please check your credentials.'
        });
      }
    } catch (error) {
      setLoginResult({
        success: false,
        message: 'Network error. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem('auth');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.user) {
          navigate('/home', { state: {username: parsed.user.firstName+' '+parsed.user.lastName, email: parsed.user.email  }});
        }
      }
    } catch (_) {
      // ignore parse/storage errors
    }
  }, [navigate]);

  return (
    <div id="main">
      <div className="left">
        <img src={illustration} alt="unstop illustration" />
      </div>
      <div className="right">
        <h2>Welcome to <br /><span className="highlight">Unstop</span></h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <button type="button" className="btn-login">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M5.76222 15.7123L4.85719 19.0909L1.54931 19.1609C0.560734 17.3273 0 15.2295 0 13.0001C0 10.8444 0.524272 8.8115 1.45358 7.02148H1.45429L4.39924 7.5614L5.6893 10.4887C5.41929 11.2758 5.27213 12.1209 5.27213 13.0001C5.27223 13.9544 5.44509 14.8688 5.76222 15.7123Z"
                fill="#FBBB00" />
              <path
                d="M25.7729 10.5718C25.9222 11.3582 26 12.1703 26 13.0004C26 13.9311 25.9022 14.839 25.7157 15.7147C25.0829 18.6947 23.4293 21.2969 21.1386 23.1384L21.1378 23.1377L17.4285 22.9484L16.9036 19.6712C18.4236 18.7798 19.6114 17.3847 20.2372 15.7147H13.2856V10.5718H20.3386H25.7729Z"
                fill="#518EF8" />
              <path
                d="M21.1376 23.1375L21.1384 23.1382C18.9105 24.9289 16.0804 26.0004 12.9997 26.0004C8.04891 26.0004 3.74459 23.2332 1.54883 19.161L5.76174 15.7124C6.8596 18.6424 9.68607 20.7282 12.9997 20.7282C14.424 20.7282 15.7583 20.3432 16.9033 19.671L21.1376 23.1375Z"
                fill="#28B446" />
              <path
                d="M21.2982 2.99288L17.0867 6.44077C15.9017 5.70007 14.5009 5.27218 13.0002 5.27218C9.61157 5.27218 6.73224 7.45362 5.68938 10.4887L1.45432 7.02151H1.45361C3.61723 2.85003 7.97584 0 13.0002 0C16.1545 0 19.0467 1.1236 21.2982 2.99288Z"
                fill="#F14336" />
            </svg>
            Login with Google
          </button>
          <button type="button" className="btn-login">
            <svg width="14" height="28" viewBox="0 0 14 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M11.444 4.64917H14V0.197167C13.559 0.1365 12.0425 0 10.2763 0C2.18965 0 4.3898 9.15833 4.06783 10.5H0V15.477H4.06666V28H9.05258V15.4782H12.9548L13.5742 10.5012H9.05141C9.27073 7.2065 8.16365 4.64917 11.444 4.64917Z"
                fill="#3B5999" />
            </svg>
            Login with Facebook
          </button>

          {/* -------------  OR  ----------------- separator */}
          <div className="separator">
            <span></span>
            <p>OR</p>
            <span></span>
          </div>

          <label htmlFor="username" className="form-label">
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M3.85 15.1C4.7 14.45 5.65 13.9375 6.7 13.5625C7.75 13.1875 8.85 13 10 13C11.15 13 12.25 13.1875 13.3 13.5625C14.35 13.9375 15.3 14.45 16.15 15.1C16.7333 14.4167 17.1875 13.6417 17.5125 12.775C17.8375 11.9083 18 10.9833 18 10C18 7.78333 17.2208 5.89583 15.6625 4.3375C14.1042 2.77917 12.2167 2 10 2C7.78333 2 5.89583 2.77917 4.3375 4.3375C2.77917 5.89583 2 7.78333 2 10C2 10.9833 2.1625 11.9083 2.4875 12.775C2.8125 13.6417 3.26667 14.4167 3.85 15.1ZM10 11C9.01667 11 8.1875 10.6625 7.5125 9.9875C6.8375 9.3125 6.5 8.48333 6.5 7.5C6.5 6.51667 6.8375 5.6875 7.5125 5.0125C8.1875 4.3375 9.01667 4 10 4C10.9833 4 11.8125 4.3375 12.4875 5.0125C13.1625 5.6875 13.5 6.51667 13.5 7.5C13.5 8.48333 13.1625 9.3125 12.4875 9.9875C11.8125 10.6625 10.9833 11 10 11ZM10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 18.6875 13.9 19.2125C12.6833 19.7375 11.3833 20 10 20Z"
                fill="#1C1B1F" />
            </svg>

            <input type="text" id="username" placeholder=" "
              {...register('username', {
                required: 'Username is required',
                validate: (value) => value === 'emilys' || 'Username must be "emilys"'
              })} />
            <span>Username</span>
          </label>
          {errors.username && (
            <div className="error-message">
              {errors.username.message}
            </div>
          )}
          <label htmlFor="email" className="form-label">
            <svg width="15" height="12" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M2 16C1.45 16 0.979167 15.8042 0.5875 15.4125C0.195833 15.0208 0 14.55 0 14V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V14C20 14.55 19.8042 15.0208 19.4125 15.4125C19.0208 15.8042 18.55 16 18 16H2ZM10 9L18 4V2L10 7L2 2V4L10 9Z"
                fill="#1C1B1F" />
            </svg>

            <input type="email" id="email" placeholder=" "
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email format (e.g., example@gmail.com)'
                }
              })} />
            <span>Email</span>
          </label>
          {errors.email && (
            <div className="error-message">
              {errors.email.message}
            </div>
          )}
          <label htmlFor="password" className="form-label">
            <svg width="17" height="8" viewBox="0 0 22 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9C6.83333 9 7.54167 8.70833 8.125 8.125C8.70833 7.54167 9 6.83333 9 6C9 5.16667 8.70833 4.45833 8.125 3.875C7.54167 3.29167 6.83333 3 6 3C5.16667 3 4.45833 3.29167 3.875 3.875C3.29167 4.45833 3 5.16667 3 6C3 6.83333 3.29167 7.54167 3.875 8.125C4.45833 8.70833 5.16667 9 6 9ZM6 12C4.33333 12 2.91667 11.4167 1.75 10.25C0.583333 9.08333 0 7.66667 0 6C0 4.33333 0.583333 2.91667 1.75 1.75C2.91667 0.583333 4.33333 0 6 0C7.35 0 8.52917 0.383333 9.5375 1.15C10.5458 1.91667 11.25 2.86667 11.65 4H20.025L22 5.975L18.5 9.975L16 8L14 10L12 8H11.65C11.2333 9.2 10.5083 10.1667 9.475 10.9C8.44167 11.6333 7.28333 12 6 12Z" fill="#1C1B1F" />
            </svg>

            <input type={showPwd ? "text" : "password"} id="password" placeholder=" "
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must contain at least 8 characters'
                }
              })} />
            <span>Password</span>

            <button
              type="button"
              className="toggle-visibility"
              aria-label={showPwd ? "Hide Password" : "Show Password"}
              onClick={() => setShowPwd(v => !v)}>
              <svg width="22" height="15" viewBox="0 0 22 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 12C12.25 12 13.3125 11.5625 14.1875 10.6875C15.0625 9.8125 15.5 8.75 15.5 7.5C15.5 6.25 15.0625 5.1875 14.1875 4.3125C13.3125 3.4375 12.25 3 11 3C9.75 3 8.6875 3.4375 7.8125 4.3125C6.9375 5.1875 6.5 6.25 6.5 7.5C6.5 8.75 6.9375 9.8125 7.8125 10.6875C8.6875 11.5625 9.75 12 11 12ZM11 10.2C10.25 10.2 9.6125 9.9375 9.0875 9.4125C8.5625 8.8875 8.3 8.25 8.3 7.5C8.3 6.75 8.5625 6.1125 9.0875 5.5875C9.6125 5.0625 10.25 4.8 11 4.8C11.75 4.8 12.3875 5.0625 12.9125 5.5875C13.4375 6.1125 13.7 6.75 13.7 7.5C13.7 8.25 13.4375 8.8875 12.9125 9.4125C12.3875 9.9375 11.75 10.2 11 10.2ZM11 15C8.56667 15 6.35 14.3208 4.35 12.9625C2.35 11.6042 0.9 9.78333 0 7.5C0.9 5.21667 2.35 3.39583 4.35 2.0375C6.35 0.679167 8.56667 0 11 0C13.4333 0 15.65 0.679167 17.65 2.0375C19.65 3.39583 21.1 5.21667 22 7.5C21.1 9.78333 19.65 11.6042 17.65 12.9625C15.65 14.3208 13.4333 15 11 15Z" fill="#1C1B1F" />
              </svg>
            </button>

          </label>
          {errors.password && (
            <div className="error-message">
              {errors.password.message}
            </div>
          )}

          <div className="remember-and-forgot">
            <label htmlFor="remember-me">
              <input type="checkbox" name="remember-me" id="remember-me" />Remember Me
            </label>
            <Link to="/">Forgot Password?</Link>
          </div>

          <button type="submit" className="btn-submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Signing in...
              </>
            ) : (
              'Login'
            )}
          </button>
          <p>Don't have an account? <Link to="/">Register</Link></p>
        </form>
      </div>
    </div>
  )
}

export default Login