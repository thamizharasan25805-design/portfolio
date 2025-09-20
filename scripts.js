const resumePanel = document.getElementById('resumePanel');
const projectsPanel = document.getElementById('projectsPanel');
const contactPanel = document.getElementById('contactPanel');

const resumeScreen = document.getElementById('resumeScreen');
const projectsScreen = document.getElementById('projectsScreen');
const contactScreen = document.getElementById('contactScreen');

const backBtns = document.querySelectorAll('.backBtn');

resumePanel.addEventListener('click', () =>
  resumeScreen.classList.add('active')
);
projectsPanel.addEventListener('click', () =>
  projectsScreen.classList.add('active')
);
contactPanel.addEventListener('click', () =>
  contactScreen.classList.add('active')
);

backBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.parentElement.classList.remove('active');
  });
});
