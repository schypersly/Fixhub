(function() {
    function applyDarkMode(isDark) {
        if (isDark) {
            document.documentElement.classList.add('dark-mode');
        } else {
            document.documentElement.classList.remove('dark-mode');
        }
        
        const toggles = document.querySelectorAll('#darkMode, .darkModeToggle');
        toggles.forEach(t => {
            if (t.type === 'checkbox') t.checked = isDark;
        });
    }

    const savedMode = localStorage.getItem('fixhub_darkmode');
    if (savedMode === 'true') {
        applyDarkMode(true);
    } else if (savedMode === null) {
        // Option: respect system preference if needed, but default is false
        // if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        //     applyDarkMode(true);
        // }
    }

    window.toggleDarkMode = function(event) {
        let isDark;
        if (event && event.target && event.target.type === 'checkbox') {
            isDark = event.target.checked;
        } else {
            isDark = !document.documentElement.classList.contains('dark-mode');
        }
        
        localStorage.setItem('fixhub_darkmode', isDark);
        applyDarkMode(isDark);
    };

    document.addEventListener('DOMContentLoaded', () => {
        const toggles = document.querySelectorAll('#darkMode, .darkModeToggle');
        toggles.forEach(t => {
            t.addEventListener('change', window.toggleDarkMode);
        });
        // Initial sync
        applyDarkMode(localStorage.getItem('fixhub_darkmode') === 'true');
    });
})();
