import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <h2>Jigyansha<span>.</span></h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <img
          src="/images/profile.jpg"
          alt="Jigyansha Mishra"
          className="profile-photo"
        />

        <p className="tag">● Available for opportunities</p>

        <h1>Hi, I'm <span>Jigyansha Mishra</span></h1>

        <h2>MCA Student | Web Developer | AWS Cloud Enthusiast</h2>

        <p className="intro">
          I build modern and user-friendly web applications
          using React, JavaScript, Node.js and modern technologies.
          I am also interested in AWS Cloud Computing and cloud services.
        </p>

        <div className="buttons">
          <a href="#projects" className="primary">View My Work ↗</a>
          <a href="#contact" className="secondary">Contact Me</a>
        </div>

        <a href="/resume.pdf" className="resume-btn" download>
          Download Resume ↓
        </a>

      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Me</h2>

        <div className="about-card">
          <h3>Building Ideas Into Reality 💻</h3>

          <p>
            I'm Jigyansha Mishra, currently pursuing Master of
            Computer Applications (MCA) at Centurion University
            of Technology and Management, Bhubaneswar.
          </p>

          <p>
            I am passionate about Web Development, MERN Stack
            Development and AWS Cloud Computing. I enjoy developing
            practical applications and solving real-world problems.
          </p>

          <p>
            I work with React.js, JavaScript, Node.js, Express.js,
            PostgreSQL and MySQL. I also have an interest in
            cloud infrastructure and AWS services.
          </p>

          <p>
            I have developed projects in healthcare, railway
            assistance, flood management and home utility services.
          </p>

          <h3>My Career Goal 🎯</h3>

          <p>
            To start my career in the IT industry, strengthen
            my technical and cloud computing skills and contribute
            to meaningful projects.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <h2>My Technical Skills</h2>

        <div className="skills">
          <span>HTML5</span>
          <span>CSS3</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>PostgreSQL</span>
          <span>MySQL</span>
          <span>Java</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>Postman</span>
        </div>

        <h2 className="cloud-heading">AWS & Cloud Technologies</h2>

        <div className="skills cloud-skills">
          <span>AWS Cloud</span>
          <span>Amazon EC2</span>
          <span>Amazon S3</span>
          <span>AWS IAM</span>
          <span>Cloud Computing</span>
          <span>Cloud Infrastructure</span>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">

        <h2>My Projects</h2>
        <p>Some real-world applications I've developed.</p>

        <div className="project-grid">

          {/* MediRoutes */}
          <div className="project-card">
            <img src="/projects/mediroutes.png" alt="MediRoutes"/>

            <h3>MediRoutes</h3>

            <p>
              Healthcare platform for managing doctors,
              patients, appointments, hospital beds,
              blood donation and emergency services.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Node.js</span>
              <span>PostgreSQL</span>
              <span>AWS</span>
            </div>

            <a
              href="https://github.com/jigyanshamishra2626-ship-it/MediRoutes"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

          {/* FloodFlow */}
          <div className="project-card">
            <img src="/projects/floodflow.png" alt="FloodFlow"/>

            <h3>FloodFlow</h3>

            <p>
              Flood management platform providing weather alerts,
              risk monitoring, emergency requests and nearby
              shelter information.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Node.js</span>
              <span>PostgreSQL</span>
              <span>Weather API</span>
            </div>

            <a
              href="https://github.com/jigyanshamishra2626-ship-it/FloodFlow"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

          {/* RailSahay */}
          <div className="project-card">
            <img src="/projects/railsahay.png" alt="RailSahay"/>

            <h3>RailSahay</h3>

            <p>
              Railway passenger assistance platform with
              complaint management, lost and found,
              emergency support and staff management.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Node.js</span>
              <span>PostgreSQL</span>
              <span>Express.js</span>
            </div>

            <a
              href="https://github.com/jigyanshamishra2626-ship-it/RailSahay"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

          {/* HomeSync */}
          <div className="project-card">
            <img src="/projects/homesync.png" alt="HomeSync"/>

            <h3>HomeSync</h3>

            <p>
              Home utility services aggregator connecting
              customers with service providers and managing
              bookings and customer requests.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>PostgreSQL</span>
            </div>

            <a
              href="https://github.com/jigyanshamishra2626-ship-it/MALL-Home-Utility-Service-2026"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

        </div>
      </section>

      {/* Education Section */}
      <section className="education" id="education">

        <h2>My Education</h2>

        <div className="education-card">
          <h3>Master of Computer Applications (MCA)</h3>
          <p>Centurion University of Technology and Management, Bhubaneswar</p>
          <span>2025 – 2027 | Pursuing</span>
          <p><strong>CGPA: 8.71</strong></p>
        </div>

        <div className="education-card">
          <h3>Bachelor of Arts (BA)</h3>
          <p>Gonasika Degree College, Keonjhar</p>
          <span>Completed</span>
          <p><strong>Percentage: 76.76%</strong></p>
        </div>

        <div className="education-card">
          <h3>Higher Secondary (12th)</h3>
          <p>Omens College, Champua</p>
          <span>Completed</span>
          <p><strong>Percentage: 56.16%</strong></p>
        </div>

        <div className="education-card">
          <h3>Matriculation (10th)</h3>
          <p>Saraswati Shishu Vidya Mandir, Champua</p>
          <span>Completed</span>
          <p><strong>Percentage: 55.66%</strong></p>
        </div>

      </section>

      {/* Experience Section */}
      <section className="experience" id="experience">

        <h2>Internship Experience</h2>

        <div className="education-card">
          <h3>MERN Stack Development Intern</h3>
          <p>Unified Mentor Private Limited</p>
          <span>3 Months</span>
          <p>
            Worked on MERN Stack Development and practical
            web application development.
          </p>
        </div>

      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">

        <h2>Let's Build Something Together</h2>

        <p>
          I'm open to IT job opportunities, internships
          and exciting development projects.
        </p>

        <div className="contact-links">

          <a href="mailto:jigyanshamishra2430@gmail.com">
            Email Me ↗
          </a>

          <a
            href="https://www.linkedin.com/in/jigyansha-mishra-b5149a340"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/jigyanshamishra2626-ship-it"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Jigyansha Mishra. All Rights Reserved.</p>
        <p>Designed & Built with ❤️</p>
      </footer>

    </div>
  )
}

export default App