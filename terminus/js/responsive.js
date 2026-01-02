function initResponsiveMenu() {
  const menuItems = document.getElementById('main-menu-items');
  const dropdownButton = document.querySelector('.main-menu-dropdown-button');
  
  if (!menuItems || !dropdownButton) return;

  function closeMenu() {
    if (menuItems && menuItems.hidePopover) {
      menuItems.hidePopover();
    }
  }

  function handleResize() {
    if (window.innerWidth > 684) {
      closeMenu();
    }
  }

  window.addEventListener('resize', handleResize);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.main-menu') && !e.target.closest('.main-menu-dropdown-button')) {
      closeMenu();
    }
  });

  const menuLinks = menuItems.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
}

function initCopyButtons() {
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('copy-button')) {
      const code = e.target.nextElementSibling.textContent;
      
      navigator.clipboard.writeText(code).then(() => {
        const originalText = e.target.textContent;
        e.target.textContent = 'Copied!';
        e.target.classList.add('copied');
        
        setTimeout(() => {
          e.target.textContent = originalText;
          e.target.classList.remove('copied');
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    }
  });
}

function initSkipLink() {
  const skipLink = document.querySelector('.skip-to-content');
  if (skipLink) {
    skipLink.addEventListener('click', (e) => {
      e.preventDefault();
      const main = document.getElementById('main');
      if (main) {
        main.focus();
        main.scrollIntoView();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initResponsiveMenu();
  initCopyButtons();
  initSkipLink();
});

export { initResponsiveMenu, initCopyButtons, initSkipLink };