const data = {
  name: "Tishitha",
  role: "B.Tech Student | CSE(AIML)",
  email: "tishitha@gmail.com",
  phone: "+91 12345 67890",
  location: "Hyderabad, India",

  about:
    "Passionate B.Tech student specializing in Artificial Intelligence & Machine Learning from Aurora University, Hyderabad. Dedicated to creating intuitive user experiences through UI/UX design and front-end development. Committed to leveraging technology to solve real-world problems.",

  education: [
    {
      degree: "B.Tech - CSE (AIML)",
      institution: "Aurora University, Hyderabad",
      status: "Currently Pursuing"
    },
    {
      degree: "Intermediate (12th Grade)",
      institution: "SR Junior College, Hyderabad",
      status: "Completed"
    },
    {
      degree: "SSC (10th Grade)",
      institution: "Sri Chaitanya High School, Hyderabad",
      status: "Completed"
    }
  ],

  designSkills: ["UI/UX Design", "Graphic Design", "Figma", "Adobe XD"],
  technicalSkills: ["HTML", "CSS", "JavaScript", "Responsive Design", "Python"],
  softSkills: ["Problem Solving", "Creativity", "Communication", "Team Collaboration"],

  interests: ["Web Design", "AI/ML Applications", "User Interface Design", "Creative Projects"]
};

document.getElementById("resume-container").innerHTML = `
<div class="resume">
  <div class="header">
    <div class="header-content">
      <h1 class="name">${data.name}</h1>
      <p class="role">${data.role}</p>
      <div class="contact-info">
        <span>📧 ${data.email}</span>
        <span>📱 ${data.phone}</span>
        <span>📍 ${data.location}</span>
      </div>
    </div>
  </div>

  <div class="main-content">
    <div class="content-wrapper">
      <section class="section">
        <h2 class="section-title">
          <span class="title-icon">👤</span>About Me
        </h2>
        <p class="section-text">${data.about}</p>
      </section>

      <section class="section">
        <h2 class="section-title">
          <span class="title-icon">🎓</span>Education
        </h2>
        <div class="education-list">
          ${data.education.map(edu => `
            <div class="education-item">
              <div class="edu-header">
                <h3>${edu.degree}</h3>
                <span class="status-badge">${edu.status}</span>
              </div>
              <p class="edu-institution">${edu.institution}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">
          <span class="title-icon">💡</span>Skills
        </h2>
        <div class="skills-category">
          <h4 class="skill-category-title">Design Skills</h4>
          <div class="skills-tags">
            ${data.designSkills.map(skill => `<span class="skill-tag design-tag">${skill}</span>`).join("")}
          </div>
        </div>
        <div class="skills-category">
          <h4 class="skill-category-title">Technical Skills</h4>
          <div class="skills-tags">
            ${data.technicalSkills.map(skill => `<span class="skill-tag tech-tag">${skill}</span>`).join("")}
          </div>
        </div>
        <div class="skills-category">
          <h4 class="skill-category-title">Soft Skills</h4>
          <div class="skills-tags">
            ${data.softSkills.map(skill => `<span class="skill-tag soft-tag">${skill}</span>`).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">
          <span class="title-icon">⭐</span>Interests
        </h2>
        <div class="interests-grid">
          ${data.interests.map(interest => `<div class="interest-item">${interest}</div>`).join("")}
        </div>
      </section>
    </div>
  </div>

  <div class="footer">
    <p>Last Updated: May 2026 | Professional Resume</p>
  </div>
</div>
`;