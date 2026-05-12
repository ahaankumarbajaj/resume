const modalData = {
  flexing: `
    <h2>Flexing It – Operations Associate</h2>
    <p>Worked with global clients including McKinsey, BCG, HUL, Coca-Cola & Colgate.</p>
    <p>Handled vendor management, operations, and strategy execution.</p>
  `,
  creativestree: `
    <h2>Creative Stree – Digital Marketing Coordinator</h2>
    <p>Managed SEO, social media, and ad campaigns.</p>
    <p>Improved brand visibility and engagement.</p>
  `,
  quickrecruit: `
    <h2>QuickRecruit – HR Intern</h2>
    <p>Recruitment, onboarding, and shortlisting candidates.</p>
  `,
  ai: `
    <h2>AI Tools</h2>
    <p>ChatGPT, Gemini AI, Claude, n8n, Google Veo, Flow</p>
  `,
  analytics: `
    <h2>Data & Analytics</h2>
    <p>Excel, Power BI, basic SQL, reporting & dashboards</p>
  `,
  soft: `
    <h2>Soft Skills</h2>
    <p>Leadership, Communication, Strategy, Problem Solving</p>
  `
};

function openModal(key) {
  document.getElementById("modal-text").innerHTML = modalData[key];
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
  faders.forEach(section => {
    const top = section.getBoundingClientRect().top;
    const trigger = window.innerHeight * 0.85;

    if (top < trigger) {
      section.classList.add('show');
    }
  });
});
