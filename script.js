document.addEventListener('DOMContentLoaded', () => {
  // Keep footer year current automatically.
  setCurrentYear();

  // Use a resilient external-link behavior for environments that block normal anchor navigation.
  enableLinkedInLinkFallback();

  // Build all project cards from one editable list.
  renderProjects();

  // Animate sections when they enter the viewport.
  enableScrollReveal();

  // Animate the navigation indicator as sections come into view.
  enableNavigationAnimation();
});

function enableLinkedInLinkFallback() {
  const linkedInLink = document.getElementById('linkedin-link');
  if (!(linkedInLink instanceof HTMLAnchorElement)) {
    return;
  }

  linkedInLink.addEventListener('click', (event) => {
    const url = linkedInLink.href;
    const popup = window.open(url, '_blank', 'noopener,noreferrer');

    // If a popup is blocked, continue with same-tab navigation.
    if (!popup) {
      event.preventDefault();
      window.location.href = url;
    }
  });
}

// Updates the footer with the current year.
function setCurrentYear() {
  const yearNode = document.getElementById('year');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
}

// This list controls the project cards shown on the page.
// Edit title, description, tags, and links to publish your own work.
function getProjects() {
  return [
    {
      title: 'Text Adventure Game',
      description: 'A personal site refresh focused on clean structure, warm visuals, and responsive design.',
      primaryTag: 'App',
      secondaryTag: 'In progress',
      codeUrl: 'https://github.com/Moises-DP030/Text-Adventure-Game.git',
      gradient: 'linear-gradient(135deg, #000000, #473520)'
    },
    {
      title: 'Karel-Starter',
      description: 'My work from the Karel weeks of COSC 10001 at TCU. Karel is a robot with very limited knowlage, that only knows 4 commands.',
      primaryTag: 'Robot',
      secondaryTag: 'Finished',
      codeUrl: 'https://github.com/Moises-DP030/karel-starter.git',
      gradient: 'linear-gradient(135deg, #000000, #473520)'
    },
    {
      title: 'Personal Website',
      description: 'Small webpage project that will be used as a protafolio to show my projects, and connect with others. ',
      primaryTag: 'Webpage',
      secondaryTag: 'In progress ',
      codeUrl: 'https://github.com/Moises-DP030/PersonalWebisteTest.git',
      gradient: 'linear-gradient(135deg, #000000, #473520)'
    }
  ];
}

// Creates project card HTML for one project object.
function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';

  const visual = document.createElement('div');
  visual.className = 'project-visual';
  visual.style.background = project.gradient;

  const body = document.createElement('div');
  body.className = 'project-body';

  body.innerHTML = `
    <div class="project-meta">
      <span class="pill">${project.primaryTag}</span>
      <span class="pill pill-muted">${project.secondaryTag}</span>
    </div>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="project-actions">
      <a class="button button-secondary" href="${project.codeUrl}" target="_blank" rel="noreferrer">Code</a>
    </div>
  `;

  card.append(visual, body);
  return card;
}

// Renders all projects into the project grid container.
function renderProjects() {
  const container = document.getElementById('project-grid');
  if (!container) {
    return;
  }

  const projects = getProjects();
  projects.forEach((project) => {
    container.appendChild(createProjectCard(project));
  });
}

// Adds a reveal effect when sections enter the viewport during scroll.
function enableScrollReveal() {
  const revealElements = document.querySelectorAll('.section-reveal');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: '0px 0px -30px 0px'
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

// Tracks the current section and updates the matching navigation link.
function enableNavigationAnimation() {
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const nav = document.querySelector('.site-nav');
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter((section) => section instanceof HTMLElement);

  if (!(nav instanceof HTMLElement) || sections.length === 0) {
    return;
  }

  let idleTimer;
  let isNavigatingToSection = false;

  function showNavigationMotion() {
    nav.classList.add('is-moving');
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      nav.classList.remove('is-moving');
      isNavigatingToSection = false;
    }, 700);
  }

  function setActiveLink(section) {
    navLinks.forEach((link) => {
      const isActive = section instanceof HTMLElement
        && link.getAttribute('href') === `#${section.id}`;
      link.classList.toggle('active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateActiveLink() {
    const contactSection = sections.find((section) => section.id === 'contact');
    const isAtPageBottom = window.scrollY + window.innerHeight
      >= document.documentElement.scrollHeight - 2;

    if (contactSection && isAtPageBottom) {
      setActiveLink(contactSection);
      return;
    }

    const activationLine = Math.max(
      nav.getBoundingClientRect().bottom,
      window.innerHeight * 0.35
    );
    const visibleSections = sections.filter(
      (section) => section.getBoundingClientRect().top <= activationLine
    );
    const currentSection = visibleSections[visibleSections.length - 1];

    if (currentSection) {
      setActiveLink(currentSection);
    } else if (window.scrollY <= 0) {
      setActiveLink(null);
    }
  }

  window.addEventListener('scroll', () => {
    showNavigationMotion();
    if (!isNavigatingToSection) {
      updateActiveLink();
    }
  }, { passive: true });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section instanceof HTMLElement) {
        isNavigatingToSection = true;
        setActiveLink(section);
        showNavigationMotion();
      }
    });
  });

  updateActiveLink();
}
