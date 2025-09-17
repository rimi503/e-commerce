document.addEventListener('DOMContentLoaded', function() {
    // Get the profile link
    const profileLink = document.getElementById('profile-link');
    
    if (profileLink) {
        profileLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Check if user is logged in
            const userData = localStorage.getItem('user');
            
            if (userData) {
                // User is logged in, go to profile page
                window.location.href = 'profile.html';
            } else {
                // User is not logged in, go to login page
                window.location.href = 'login.html';
            }
        });
    }
});