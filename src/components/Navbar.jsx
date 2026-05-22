import "../styles/nav.scss"
function Navbar(){
    return(
        <nav className="navbar">
            <h1 className="logo">TravelWithUs</h1>
            <ul className="nav-links">
                <li><a href="#">About</a></li>
                <li><a href="#">Places</a></li>
                <li><a href="#">Blogs</a></li>
                <li><a href="#">Team</a></li>
            </ul>
        </nav>
    )
}
export default Navbar