import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import "./homePage.css";

export default function HomePage() {
  return (
    <div className="homepage">
      <section className="hero">
        <div className="hero-content">
          <h1>
            <TypeAnimation
              sequence={["Welcome to DevGPT", 1000]}
              speed={50}
              wrapper="span"
            />
          </h1>
          <p>Your AI-powered coding assistant for faster development</p>
          <Link to="/dashboard" className="cta-button">
            Get Started
          </Link>
        </div>

        <div className="hero-image">
          <img src="/bot.png" alt="DevGPT Bot" className="bot-image" />
        </div>
      </section>

      <section className="demo-section">
        <h2>See DevGPT in Action</h2>
        <div className="chat-demo">
          <div className="chat-container">
            <div
              className="chat-message human"
              style={{ animationDelay: "0s" }}
            >
              <div className="message-bubble">
                How do I create a React component?
              </div>
            </div>
            <div
              className="chat-message bot"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="message-bubble">
                <TypeAnimation
                  sequence={[
                    "Here's a simple React component:\n\nfunction MyComponent() {\n  return <div>Hello</div>\n}",
                    4000,
                  ]}
                  speed={20}
                  wrapper="span"
                />
              </div>
            </div>
            <div
              className="chat-message human"
              style={{ animationDelay: "6.5s" }}
            >
              <div className="message-bubble">How do I handle form inputs?</div>
            </div>
            <div
              className="chat-message bot"
              style={{ animationDelay: "7.3s" }}
            >
              <div className="message-bubble">
                <TypeAnimation
                  sequence={[
                    "Use useState to manage form state:\n\nfunction Form() {\n  const [input, setInput] = useState('');\n  return <input value={input} onChange={(e) => setInput(e.target.value)} />\n}",
                    4000,
                  ]}
                  speed={20}
                  wrapper="span"
                />
              </div>
            </div>
            <div
              className="chat-message human"
              style={{ animationDelay: "13.8s" }}
            >
              <div className="message-bubble">What about API calls?</div>
            </div>
            <div
              className="chat-message bot"
              style={{ animationDelay: "14.6s" }}
            >
              <div className="message-bubble">
                <TypeAnimation
                  sequence={[
                    "Use useEffect with fetch:\n\nuseEffect(() => {\n  fetch('/api/data')\n    .then(res => res.json())\n    .then(data => setData(data))\n}, [])",
                    4000,
                  ]}
                  speed={20}
                  wrapper="span"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast</h3>
            <p>Get instant code suggestions and solutions</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <h3>Accurate</h3>
            <p>Powered by advanced AI models</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure</h3>
            <p>Your code and conversations are private</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Scalable</h3>
            <p>Works with projects of any size</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to boost your development?</h2>
        <p>Start using DevGPT today and write better code faster</p>
        <Link to="/dashboard" className="cta-button-secondary">
          Launch Dashboard
        </Link>
      </section>
    </div>
  );
}
