// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        // Update active state
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        this.classList.add('active');
    });
});

// About tab switching
function showAboutTab(tabName) {
    // Hide all about tabs
    document.getElementById('summary-tab').classList.add('hidden');
    document.getElementById('education-tab').classList.add('hidden');
    
    // Show selected tab
    if (tabName === 'summary') {
        document.getElementById('summary-tab').classList.remove('hidden');
    } else if (tabName === 'education') {
        document.getElementById('education-tab').classList.remove('hidden');
    }
    
    // Update tab button states
    document.querySelectorAll('.about-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Tab switching for timeline
function showTab(tabName) {
    // Hide all timelines
    document.getElementById('work-timeline').classList.add('hidden');
    document.getElementById('publications-timeline').classList.add('hidden');
    document.getElementById('projects-timeline').classList.add('hidden');
    
    // Show selected timeline
    if (tabName === 'work') {
        document.getElementById('work-timeline').classList.remove('hidden');
    } else if (tabName === 'publications') {
        document.getElementById('publications-timeline').classList.remove('hidden');
    } else if (tabName === 'projects') {
        document.getElementById('projects-timeline').classList.remove('hidden');
    }
    
    // Update tab button states
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Download Resume function
function downloadResume() {
    // Hide portfolio content and show resume content
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    const resumeContent = document.querySelector('.resume-content');
    
    // Temporarily hide portfolio content
    sidebar.style.display = 'none';
    mainContent.style.display = 'none';
    resumeContent.style.display = 'block';
    
    // Trigger print dialog (user can save as PDF)
    window.print();
    
    // Restore portfolio content after printing
    setTimeout(() => {
        sidebar.style.display = '';
        mainContent.style.display = '';
        resumeContent.style.display = 'none';
    }, 1000);
}

// Update active nav on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${sectionId}`) {
                    item.classList.add('active');
                }
            });
        }
    });
});