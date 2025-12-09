$(document).ready(function(){
    
    // 1. Dark Mode Toggle
    $('#theme-toggle').click(function(){
        $('body').toggleClass('dark-mode');
        const isDark = $('body').hasClass('dark-mode');
        $(this).text(isDark ? '☀️ Light Mode' : '🌙 Dark Mode');
    });

    // 2. Navigation Logic (Single Page Application feel)
    $('.nav-links a').click(function(e){
        e.preventDefault();
        let target = $(this).attr('href').substring(1);
        showSection(target);
    });

    function showSection(sectionId) {
        $('.page-section').hide(); // Hide all sections
        $('#' + sectionId).fadeIn(); // Fade in the target
        
        // Update nav active state
        $('.nav-links a').css('color', 'var(--text-color)');
        $('a[href="#'+sectionId+'"]').css('color', 'var(--primary)');
    }

    // Initialize
    showSection('home');
});

// Helper function for the button in Bio
function scrollToResume() {
    $('.page-section').hide();
    $('#resume').fadeIn();
}