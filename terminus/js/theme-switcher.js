class ThemeSwitcher {
  constructor() {
    this.themes = [
      'terminus',
      'tokyo-night',
      'solarized-dark',
      'nord',
      'one-dark',
      'gruvbox-dark',
      'oled-abyss',
      'solar-flare',
      'catppuccin-latte',
      'catppuccin-frappe',
      'catppuccin-macchiato',
      'catppuccin-mocha'
    ];
    
    this.currentTheme = localStorage.getItem('terminus-theme') || 'terminus';
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.createThemeSelector();
  }

  applyTheme(themeName) {
    const body = document.body;
    body.setAttribute('data-theme', themeName);
    localStorage.setItem('terminus-theme', themeName);
    this.currentTheme = themeName;
  }

  createThemeSelector() {
    const selector = document.createElement('div');
    selector.className = 'theme-selector';
    
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'Select color scheme');
    
    this.themes.forEach(theme => {
      const option = document.createElement('option');
      option.value = theme;
      option.textContent = theme.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      option.selected = theme === this.currentTheme;
      select.appendChild(option);
    });
    
    select.addEventListener('change', (e) => {
      this.applyTheme(e.target.value);
    });
    
    selector.appendChild(select);
    
    const target = document.querySelector('.header-container');
    if (target) {
      target.appendChild(selector);
    }
  }

  cycleTheme() {
    const currentIndex = this.themes.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % this.themes.length;
    this.applyTheme(this.themes[nextIndex]);
    
    const select = document.querySelector('.theme-selector select');
    if (select) {
      select.value = this.themes[nextIndex];
    }
  }

  getSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'solar-flare';
    }
    return 'terminus';
  }

  useSystemTheme() {
    const systemTheme = this.getSystemTheme();
    this.applyTheme(systemTheme);
    
    const select = document.querySelector('.theme-selector select');
    if (select) {
      select.value = systemTheme;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.themeSwitcher = new ThemeSwitcher();
  
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'T') {
      e.preventDefault();
      window.themeSwitcher.cycleTheme();
    }
  });
});

export { ThemeSwitcher };