// Dynamic Page Routing Controller
document.addEventListener('DOMContentLoaded', () => {
    const navigationButtons = document.querySelectorAll('.nav-btn');
    const pageSections = document.querySelectorAll('.page-content');

    navigationButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            
            // Get data target identity attribute
            const targetPageId = button.getAttribute('data-target');
            switchPage(targetPageId);
        });
    });
});

// Reusable script method to swap views and scroll to top smoothly
function switchPage(pageId) {
    const pageSections = document.querySelectorAll('.page-content');
    const navigationButtons = document.querySelectorAll('.nav-btn');

    // Remove active markers everywhere
    pageSections.forEach(page => page.classList.remove('active-page'));
    navigationButtons.forEach(btn => btn.classList.remove('active'));

    // Activate the specific requested section block
    const activeTarget = document.getElementById(pageId);
    if (activeTarget) {
        activeTarget.classList.add('active-page');
        
        // Synchronize state flag on Navbar UI links
        const associatedBtn = document.querySelector(`[data-target="${pageId}"]`);
        if (associatedBtn) associatedBtn.classList.add('active');

        // Snap scroll focus up instantly for clean page presentation
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Handling Interactive Form Submissions Safely
const enquiryForm = document.getElementById('enquiryForm');
const successMessage = document.getElementById('formSuccess');

if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop standard browser page reloads

        // Gather metrics for network payloads or API ingestion
        const payloadData = {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            type: document.getElementById('enquiryType').value,
            msg: document.getElementById('message').value
        };

        console.log('Enquiry successfully structured:', payloadData);

        // Display confirmation toast to user interface instantly
        successMessage.style.display = 'block';
        enquiryForm.reset();

        // Expire notification window after 5 seconds automatically
        setTimeout(() => {
            successMessage.style.opacity = '0';
            setTimeout(() => {
                successMessage.style.display = 'none';
                successMessage.style.opacity = '1';
            }, 400);
        }, 5000);
    });
}