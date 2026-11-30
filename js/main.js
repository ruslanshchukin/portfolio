const root = document.documentElement; // тег <html>
const btn  = document.getElementById('themeToggle');

// при загрузке: сохранённая тема, иначе системная, иначе тёмная
// ved lasting: et lagret tema, ett systemtema og ett mørkt tema
const saved = localStorage.getItem('theme');
const systemLight = window.matchMedia('(prefers-color-scheme: light)').matches;
root.dataset.theme = saved || (systemLight ? 'light' : 'dark');

btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
});