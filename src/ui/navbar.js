// Navbar component
function createNavbar() {
    return `
        <nav class="navbar">
            <div class="logo">AuthSystem</div>
            <ul class="nav-links">
                <li><a href="/">Home</a></li>
                <li><a href="/login">Login</a></li>
            </ul>
        </nav>
    `;
}

module.exports = createNavbar;
