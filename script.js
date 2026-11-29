const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'CLOSE' : 'MENU';
  });

  nav.addEventListener('click', (event) => {
    if (event.target.tagName === 'A') {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = 'MENU';
    }
  });
}

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

const copyEmail = document.getElementById('copyEmail');
if (copyEmail) {
  copyEmail.addEventListener('click', async () => {
    const email = 'anthonyblachut1965@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('EMAIL COPIED');
    } catch (error) {
      showToast(email);
    }
  });
}
