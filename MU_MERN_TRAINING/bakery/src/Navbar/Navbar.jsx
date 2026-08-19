import { useState } from 'react'

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
    {/* <!-- Floating decorative elements --> */}
        <div className="float-decoration sparkle sparkle-1">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 0L22.5 17.5L40 20L22.5 22.5L20 40L17.5 22.5L0 20L17.5 17.5L20 0Z" fill="#FFB4A2" opacity="0.6"/>
        </svg>
    </div>
    <div className="float-decoration sparkle sparkle-2">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 0L17 13L30 15L17 17L15 30L13 17L0 15L13 13L15 0Z" fill="#D4C5F9" opacity="0.6"/>
        </svg>
    </div>
    <div className="float-decoration sparkle sparkle-3">
        <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.5 0L19.5 15.5L35 17.5L19.5 19.5L17.5 35L15.5 19.5L0 17.5L15.5 15.5L17.5 0Z" fill="#B8E6D5" opacity="0.6"/>
        </svg>
    </div>
    
{/* <!-- Header --> */}
    <header>
        <div className="header-wrapper">
            <div className="logo">
                <svg className="logo-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="45" r="35" fill="#FFB4A2"/>
                    <circle cx="38" cy="38" r="5" fill="#8DC4B2"/>
                    <circle cx="62" cy="38" r="5" fill="#8DC4B2"/>
                    <path d="M35 55Q50 65 65 55" stroke="#8DC4B2" strokeWidth="3" strokeLinecap="round" fill="none"/>
                    <circle cx="30" cy="35" r="8" fill="#FFD4C4"/>
                    <circle cx="70" cy="35" r="8" fill="#FFD4C4"/>
                </svg>
                Sweet Dreams
            </div>
            <button className={`menu-toggle${isMenuOpen ? ' active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle navigation" aria-expanded={isMenuOpen}>
                <span></span>
                <span></span>
                <span></span>
            </button>
            <nav id="mainNav" className={isMenuOpen ? 'active' : ''}>
                <a href="#home" className="active" onClick={() => setIsMenuOpen(false)}>Home</a>
                <a href="#menu" onClick={() => setIsMenuOpen(false)}>Menu</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </nav>
        </div>
    </header>

    </>
  )
}

export default Navbar
