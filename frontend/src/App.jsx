
import { useState } from "react";
import "./App.css";

function App() {
  const [profile, setProfile] = useState({
    name: "Alex Morgan",
    role: "Full Stack Developer",
    bio: "Building digital experiences with creativity and technology. Passionate about solving real-world problems through code.",
    image: "",
    location: "Chennai, India",
    email: "alex@example.com",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
    portfolio: "https://example.com",
  });

  const [skills, setSkills] = useState([
    "React.js",
    "JavaScript",
    "Node.js",
    "Python",
  ]);

  const [skillInput, setSkillInput] = useState("");
  const [theme, setTheme] = useState("violet");

  const updateProfile = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const addSkill = () => {
    const value = skillInput.trim();

    if (value && !skills.includes(value)) {
      setSkills([...skills, value]);
      setSkillInput("");
    }
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter((item) => item !== skill));
  };

  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">P</div>
          <span>Persona<span className="brand-highlight">Forge</span></span>
        </div>

        <div className="nav-right">
          <span className="status-dot"></span>
          <span>Profile Studio</span>
          <div className="nav-avatar">PF</div>
        </div>
      </header>

      <main className="main-container">
        <section className="hero">
          <div className="eyebrow">
            <span>✦</span> YOUR DIGITAL IDENTITY STUDIO
          </div>

          <h1>
            Build your identity.
            <br />
            <span>Make your mark.</span>
          </h1>

          <p>
            Create a stunning professional profile card that
            represents who you are and what you do.
          </p>
        </section>

        <div className="workspace">
          <section className="editor-panel">
            <div className="panel-heading">
              <div>
                <span className="section-label">01 — CUSTOMIZE</span>
                <h2>Profile details</h2>
                <p>Tell the world a little about yourself.</p>
              </div>
              <span className="edit-icon">✎</span>
            </div>

            <form onSubmit={(e) => e.preventDefault()}>
              <div className="field">
                <label>FULL NAME</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={updateProfile}
                  placeholder="Enter your name"
                />
              </div>

              <div className="field">
                <label>PROFESSIONAL TITLE</label>
                <input
                  name="role"
                  value={profile.role}
                  onChange={updateProfile}
                  placeholder="e.g. Full Stack Developer"
                />
              </div>

              <div className="field">
                <label>ABOUT YOU</label>
                <textarea
                  name="bio"
                  value={profile.bio}
                  onChange={updateProfile}
                  placeholder="Write a short professional bio..."
                  rows="4"
                />
                <span className="field-hint">
                  Make your introduction memorable.
                </span>
              </div>

              <div className="field">
                <label>PROFILE IMAGE URL</label>
                <input
                  name="image"
                  value={profile.image}
                  onChange={updateProfile}
                  placeholder="https://example.com/photo.jpg"
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label>LOCATION</label>
                  <input
                    name="location"
                    value={profile.location}
                    onChange={updateProfile}
                    placeholder="Your location"
                  />
                </div>

                <div className="field">
                  <label>EMAIL</label>
                  <input
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={updateProfile}
                    placeholder="Your email"
                  />
                </div>
              </div>

              <div className="field">
                <label>SKILLS & EXPERTISE</label>

                <div className="skill-input">
                  <input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    placeholder="Add a skill..."
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="add-button"
                  >
                    + Add
                  </button>
                </div>

                <div className="skill-list">
                  {skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        aria-label={`Remove ${skill}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="field">
                <label>SOCIAL LINKS</label>

                <input
                  name="github"
                  value={profile.github}
                  onChange={updateProfile}
                  placeholder="GitHub URL"
                />

                <input
                  name="linkedin"
                  value={profile.linkedin}
                  onChange={updateProfile}
                  placeholder="LinkedIn URL"
                />

                <input
                  name="portfolio"
                  value={profile.portfolio}
                  onChange={updateProfile}
                  placeholder="Portfolio URL"
                />
              </div>
            </form>
          </section>

          <section className="preview-panel">
            <div className="preview-heading">
              <div>
                <span className="section-label">02 — LIVE PREVIEW</span>
                <h2>Your identity card</h2>
              </div>
              <span className="live-badge">
                <span></span> LIVE
              </span>
            </div>

            <div className="theme-selector">
              <span>CHOOSE YOUR THEME</span>
              <div className="theme-options">
                {["violet", "ocean", "sunset"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setTheme(item)}
                    className={`theme-button ${item} ${
                      theme === item ? "selected" : ""
                    }`}
                    aria-label={`Select ${item} theme`}
                  />
                ))}
              </div>
            </div>

            <div className="card-stage">
              <article className={`profile-card ${theme}`}>
                <div className="card-glow"></div>

                <div className="card-top">
                  <span className="card-brand">
                    <span>✦</span> PERSONAFORGE
                  </span>
                  <span className="card-number">PROFILE / 001</span>
                </div>

                <div className="profile-avatar">
                  {profile.image ? (
                    <img
                      src={profile.image}
                      alt="Profile"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}
                  {!profile.image && <span>{initials || "PF"}</span>}
                </div>

                <div className="card-info">
                  <span className="profile-label">
                    DIGITAL IDENTITY
                  </span>

                  <h2>{profile.name || "Your Name"}</h2>
                  <h3>{profile.role || "Your Professional Title"}</h3>

                  <p>{profile.bio || "Your professional bio will appear here."}</p>

                  <div className="profile-meta">
                    <span>⌖ {profile.location || "Your Location"}</span>
                    <span>✉ {profile.email || "Your Email"}</span>
                  </div>

                  <div className="card-divider"></div>

                  <span className="skills-heading">
                    EXPERTISE & SKILLS
                  </span>

                  <div className="card-skills">
                    {skills.length ? (
                      skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))
                    ) : (
                      <span>Add your skills</span>
                    )}
                  </div>

                  <div className="social-links">
                    <a href={profile.github} target="_blank" rel="noreferrer">GH ↗</a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">IN ↗</a>
                    <a href={profile.portfolio} target="_blank" rel="noreferrer">WEB ↗</a>
                  </div>
                </div>

                <div className="card-footer">
                  <span>CRAFTED WITH PERSONAFORGE</span>
                  <span>✦</span>
                </div>
              </article>
            </div>

            <div className="preview-note">
              <span>✧</span>
              Your changes appear instantly in the preview.
            </div>

            <div className="preview-stats">
              <div>
                <strong>{skills.length}</strong>
                <span>SKILLS</span>
              </div>
              <div>
                <strong>03</strong>
                <span>THEMES</span>
              </div>
              <div>
                <strong>LIVE</strong>
                <span>PREVIEW</span>
              </div>
            </div>
          </section>
        </div>

        <footer className="footer">
          <span>© 2026 PersonaForge Studio</span>
          <span>DESIGNED FOR YOUR NEXT CHAPTER ✦</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
