// Work descriptions. Edit these when your experience changes.
const entries = {
  "xivir": {
    "name": "Xivir",
    "category": "personal project",
    "role": "Personal portfolio website",
    "date": "April 2026 – Present · Dudley, NC",
    "blurb": "I built Xivir as a personal portfolio to bring together my projects, academic work, and personality. The focus is a cute, clean design with intuitive project pages that help visitors understand the work at a glance.",
    "highlights": [],
    "tools": "HTML · CSS · JavaScript"
  },
  "oasis": {
    "name": "OASIS",
    "category": "experience",
    "role": "IT Support Specialist",
    "date": "August 2026 – Present · UNC Chapel Hill",
    "blurb": "At OASIS, I troubleshoot technical support requests for the UNC School of Arts & Sciences, supporting a community of 3,000+ faculty, staff, and students. I work with an IT team to keep systems reliable and make everyday technical workflows smoother.",
    "highlights": [
      "Collaborate across 5+ operational domains, including OS deployments, software installation, data security, and process documentation.",
      "Independently onboard new diagnostic technologies."
    ]
  },
  "shpe": {
    "name": "SHPE",
    "category": "leadership & community",
    "role": "Outreach Director · Society of Hispanic Professional Engineers",
    "date": "May 2026 – Present · Chapel Hill, NC",
    "blurb": "As Outreach Director, I connect campus initiatives with the people they serve. I coordinate across teams, study engagement patterns and attendee feedback, and use those insights to improve participation and the workshop experience.",
    "highlights": [
      "Helped launch SHPE at UNC’s first formal mentorship program with Amethyst Lumley-Murillo, creating one-on-one connections between mentors and mentees.",
      "Led outreach for 10+ campus initiatives across 4 internal teams, contributing to a 31% increase in community participation.",
      "Presented engagement insights that improved workshop retention by 27%.",
      "Reduced administrative coordination time by 10%, with 100% on-time execution across flagship events."
    ]
  },
  "solhacks": {
    "name": "SolHacks",
    "category": "leadership & community",
    "role": "Volunteer Programming Director",
    "date": "September 2026 – Present · Chapel Hill, NC",
    "blurb": "I coordinate 20+ volunteers across multiple phases of the hackathon, organizing responsibilities and resolving issues as they arise. My work translates event requirements into clear assignments and keeps volunteers and logistics leadership aligned.",
    "highlights": [
      "Design and implement a structured task-allocation system to improve volunteer coordination.",
      "Collaborate on event infrastructure and communicate workflows, adapting plans as operational needs change."
    ]
  },
  "gwc": {
    "name": "Girls Who Code",
    "category": "leadership & community",
    "role": "Professional Development Marketing Director",
    "date": "September 2026 – Present · Chapel Hill, NC",
    "blurb": "I develop member retention strategies and outreach campaigns for Girls Who Code. By analyzing engagement patterns and listening to member feedback, I help identify ways to strengthen participation and improve the experience across programs and events.",
    "highlights": [
      "Build campaigns that re-engage members using data-driven insights.",
      "Collaborate on new engagement initiatives, turning member feedback into actionable improvements."
    ]
  }
};

// Show the section selected in the bottom navigation.
const pageNames = {
  home: 'Portfolio',
  work: 'Work & experience',
  about: 'About',
  guestbook: 'Guestbook',
};

function showPage() {
  const requestedPage = window.location.hash.slice(1);
  const currentPage = Object.hasOwn(pageNames, requestedPage) ? requestedPage : 'home';

  document.querySelectorAll('.page').forEach(function (page) {
    page.hidden = page.id !== currentPage;
  });

  document.querySelectorAll('.page-nav a').forEach(function (link) {
    if (link.hash === '#' + currentPage) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  document.title = 'Cinthya Xivir Perez · ' + pageNames[currentPage];
  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', showPage);
showPage();

// Open the details for a work card.
const workDialog = document.getElementById('entryDialog');

document.querySelectorAll('[data-entry]').forEach(function (button) {
  button.addEventListener('click', function () {
    const entry = entries[button.dataset.entry];
    document.getElementById('entryCategory').textContent = entry.category;
    document.getElementById('entryHeading').textContent = entry.name;
    document.getElementById('entryRole').textContent = entry.role;
    document.getElementById('entryDate').textContent = entry.date;
    document.getElementById('entryBlurb').textContent = entry.blurb;

    const highlights = document.getElementById('entryHighlights');
    highlights.replaceChildren();
    entry.highlights.forEach(function (text) {
      const item = document.createElement('li');
      item.textContent = text;
      highlights.appendChild(item);
    });
    highlights.hidden = entry.highlights.length === 0;

    const tools = document.getElementById('entryTools');
    tools.textContent = entry.tools || '';
    tools.hidden = !entry.tools;
    workDialog.showModal();
  });
});

// Close a dialog with its close button, Escape, or a click outside it.
document.querySelectorAll('.dialog-close').forEach(function (button) {
  button.addEventListener('click', function () {
    button.closest('dialog').close();
  });
});

document.querySelectorAll('dialog').forEach(function (dialog) {
  dialog.addEventListener('click', function (event) {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom;
    if (outside) dialog.close();
  });
});

// Design credits and the optional bear cursor.
document.getElementById('credits').addEventListener('click', function () {
  document.getElementById('creditsDialog').showModal();
});

document.getElementById('cursorToggle').addEventListener('click', function () {
  const normalCursor = document.body.classList.toggle('normal-cursor');
  this.textContent = normalCursor ? 'turn bear cursor on' : 'turn bear cursor off';
});
