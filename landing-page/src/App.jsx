import { useState } from 'react'
import './App.css'

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div>
      {/* Hero Section */}
      <header className="hero">
        <h1>Welcome to My Page</h1>
        <p>Your solution starts here.</p>
        <a href="#about" className="btn">Learn More</a>
      </header>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>This is a simple and clean landing page built with React and CSS. Great for beginners!</p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="4" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Login/Signup Section */}
      <section className="auth">
        <div className="auth-tabs">
          <button onClick={() => setIsLogin(true)} className={isLogin ? 'active' : ''}>Login</button>
          <button onClick={() => setIsLogin(false)} className={!isLogin ? 'active' : ''}>Sign Up</button>
        </div>

        {isLogin ? (
          <form className="auth-form">
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
          </form>
        ) : ( // signup form
          <form className="auth-form">
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Sign Up</button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Your Name. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
