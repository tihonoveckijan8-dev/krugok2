(function() {
    const desktopNav = document.getElementById('desktopNav');
    const mobileMenuContainer = document.getElementById('mobileMenuContainer');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const header = document.getElementById('header');
    const tabContents = document.querySelectorAll('.tab-content');

    function populateMobileMenu() {
        const desktopButtons = desktopNav.querySelectorAll('.nav-tab');
        mobileMenuContainer.innerHTML = '';
        desktopButtons.forEach(btn => {
            const clone = btn.cloneNode(true);
            clone.classList.remove('active');
            mobileMenuContainer.appendChild(clone);
        });
    }
    populateMobileMenu();

    function switchTab(tabId) {
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        const targetTabs = document.querySelectorAll(`[data-tab="${tabId}"]`);
        targetTabs.forEach(t => t.classList.add('active'));
        const targetContent = document.getElementById(`tab-${tabId}`);
        if (targetContent) targetContent.classList.add('active');
        closeMobileMenu();
        if (window.innerWidth < 900) {
            document.getElementById('mainContent').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (history.pushState) {
            history.pushState(null, null, '#' + tabId);
        }
    }

    function openMobileMenu() {
        mobileOverlay.classList.add('show');
        mobileMenuBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
        document.body.style.overflow = 'hidden';
        const activeDesktop = desktopNav.querySelector('.nav-tab.active');
        if (activeDesktop) {
            const activeTabId = activeDesktop.getAttribute('data-tab');
            mobileMenuContainer.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
            const activeMobile = mobileMenuContainer.querySelector(`[data-tab="${activeTabId}"]`);
            if (activeMobile) activeMobile.classList.add('active');
        }
    }

    function closeMobileMenu() {
        mobileOverlay.classList.remove('show');
        mobileMenuBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
        document.body.style.overflow = '';
    }

    document.addEventListener('click', function(e) {
        const tabBtn = e.target.closest('.nav-tab');
        if (tabBtn) {
            e.preventDefault();
            switchTab(tabBtn.getAttribute('data-tab'));
        }
    });

    mobileMenuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        mobileOverlay.classList.contains('show') ? closeMobileMenu() : openMobileMenu();
    });

    mobileOverlay.addEventListener('click', function(e) {
        if (e.target === mobileOverlay) closeMobileMenu();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileOverlay.classList.contains('show')) {
            closeMobileMenu();
        }
    });

    document.getElementById('logoLink').addEventListener('click', function(e) {
        e.preventDefault();
        switchTab('home');
    });

    window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 10));

    window.openLightbox = function(emoji, caption) {
        const lb = document.getElementById('lightbox');
        document.getElementById('lightboxContent').innerHTML = `${emoji}<br><small style="font-size:clamp(0.8rem,2vw,1rem);color:var(--text-muted);display:block;margin-top:1rem;">${caption}</small>`;
        lb.classList.add('show');
        document.body.style.overflow = 'hidden';
    };
    window.closeLightbox = function() {
        document.getElementById('lightbox').classList.remove('show');
        document.body.style.overflow = '';
    };
    document.getElementById('lightbox').addEventListener('click', function(e) {
        if (e.target === this) closeLightbox();
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.getElementById('lightbox').classList.contains('show')) {
            closeLightbox();
        }
    });

    function restoreTabFromHash() {
        const hash = window.location.hash.replace('#', '');
        if (['home','history','teacher','gallery','works','program'].includes(hash)) {
            switchTab(hash);
        }
    }
    restoreTabFromHash();
    window.addEventListener('hashchange', restoreTabFromHash);
})();