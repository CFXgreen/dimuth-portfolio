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
    });
});

// Download Resume function
function downloadResume() {
    // Hide portfolio content and show resume content
    const portfolioElements = document.querySelectorAll('.portfolio-nav, .portfolio-hero, .portfolio-section');
    const resumeContent = document.querySelector('.resume-content');
    
    // Temporarily hide portfolio content
    portfolioElements.forEach(el => el.style.display = 'none');
    resumeContent.style.display = 'block';
    
    // Trigger print dialog (user can save as PDF)
    window.print();
    
    // Restore portfolio content after printing
    setTimeout(() => {
        portfolioElements.forEach(el => el.style.display = '');
        resumeContent.style.display = 'none';
    }, 1000);
}

// Alternative method using a library like jsPDF (if you want automatic PDF generation)
// You would need to include the jsPDF library for this to work
function generatePDF() {
    // This would require jsPDF library
    // const { jsPDF } = window.jspdf;
    // const pdf = new jsPDF();
    // pdf.html(document.querySelector('.resume-content'), {
    //     callback: function (pdf) {
    //         pdf.save('Dimuth_Panditharatne_Resume.pdf');
    //     }
    // });
}

// Add scroll effect to navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.portfolio-nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});