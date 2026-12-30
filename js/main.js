// Smooth scroll nav
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Active nav highlight
var sections = document.querySelectorAll('section[id]');
function updateActiveNav() {
    var scrollPos = window.scrollY + 140;
    sections.forEach(function(section) {
        var top = section.offsetTop;
        var bottom = top + section.offsetHeight;
        var link = document.querySelector('nav a[href="#' + section.id + '"]');
        if (!link) return;
        if (scrollPos >= top && scrollPos < bottom) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// Reveal on scroll
var reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    reveals.forEach(function(el) { observer.observe(el); });
} else {
    reveals.forEach(function(el) { el.classList.add('visible'); });
}

// Typing animation
var typingEl = document.getElementById('typing-text');
var phrases = ['Reggae & Dancehall DJ', 'Amapiano Selector', 'Old School Bongo', 'MC & Event Organiser'];
var phraseIndex = 0, charIndex = 0, isDeleting = false;

function typeLoop() {
    var current = phrases[phraseIndex];
    if (!isDeleting) {
        typingEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
            isDeleting = true;
            setTimeout(typeLoop, 1400);
            return;
        }
        setTimeout(typeLoop, 75);
    } else {
        typingEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }
        setTimeout(typeLoop, 38);
    }
}
if (typingEl) typeLoop();

// Light/Dark toggle
var toggle = document.createElement('button');
toggle.id = 'theme-toggle';
toggle.textContent = 'Light mode';
document.body.appendChild(toggle);
toggle.addEventListener('click', function() {
    document.body.classList.toggle('light');
    toggle.textContent = document.body.classList.contains('light') ? 'Dark mode' : 'Light mode';
});

// Back to top
var backBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', function() {
    backBtn.classList.toggle('show', window.scrollY > 400);
});
backBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Filter tabs
document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
        this.classList.add('active');
        var filter = this.getAttribute('data-filter');
        document.querySelectorAll('.mix-card').forEach(function(card) {
            var category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// Vibe selector
var nowPlaying = document.getElementById('now-playing');
document.querySelectorAll('.play-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        var mixName = this.getAttribute('data-mix');
        nowPlaying.textContent = mixName;
        document.querySelectorAll('.play-btn').forEach(function(b) { b.textContent = '▶ Preview Vibe'; });
        this.textContent = '✦ Selected';
    });
});
document.getElementById('stop-preview').addEventListener('click', function() {
    nowPlaying.textContent = 'Nothing selected';
    document.querySelectorAll('.play-btn').forEach(function(b) { b.textContent = '▶ Preview Vibe'; });
});

// Booking form -> mailto
var contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var name = this.name.value;
        var date = this.date.value;
        var type = this.type.value;
        var location = this.location.value;
        var message = this.message.value;

        var subject = encodeURIComponent('DJ Blitz Booking Request — ' + type + ' (' + name + ')');
        var body = encodeURIComponent(
            'Name: ' + name + '\n' +
            'Event Date: ' + date + '\n' +
            'Service: ' + type + '\n' +
            'Location: ' + location + '\n\n' +
            message
        );
        window.location.href = 'mailto:mashkayler254@gmail.com?subject=' + subject + '&body=' + body;
    });
}