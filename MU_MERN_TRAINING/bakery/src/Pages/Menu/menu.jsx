 function Menu() {
  return (
    <>
      
      {/* Today's Special Section */}
    <section className="todays-special">
        <div className="special-container">
            <div style={{textAlign: 'center'}}>
                <span className="special-badge">⚡ LIMITED TIME OFFER ⚡</span>
                <h2 className="section-title" style={{marginBottom: '0.5rem'}}>Today's Special</h2>
                <p className="section-subtitle">Hurry! This sweet deal won't last long! 🎯</p>
            </div>
            
            <div className="special-content">
                <div className="special-image">
                    <img src="images/unicorn-dream-cake.jpg" alt="Unicorn Dream Cake" />
                    <span className="special-tag">🦄 50% OFF!</span>
                    <div className="stock-indicator">
                        <div>⚡ Only <strong>7 left</strong> in stock!</div>
                        <div className="stock-bar">
                            <div className="stock-fill" style={{width: '35%'}}></div>
                        </div>
                    </div>
                </div>

                <div className="special-details">
                    <h2>Unicorn Dream Cake</h2>
                    
                    <div className="special-price-row">
                        <span className="special-original-price">$24.00</span>
                        <span className="special-price">$12.00</span>
                        <span className="special-discount">50% OFF</span>
                    </div>

                    <p className="special-description">
                        A magical rainbow-layered cake with vanilla buttercream, topped with edible glitter, colorful swirls, and a golden horn. Perfect for birthdays or just making any day special! This enchanting creation is handcrafted fresh daily.
                    </p>

                    <div className="countdown-container">
                        <div className="countdown-label">⏰ Offer Ends In:</div>
                        <div className="countdown">
                            <div className="countdown-item">
                                <span className="countdown-number" id="days">00</span>
                                <span className="countdown-label-text">Days</span>
                            </div>
                            <div className="countdown-item">
                                <span className="countdown-number" id="hours">00</span>
                                <span className="countdown-label-text">Hours</span>
                            </div>
                            <div className="countdown-item">
                                <span className="countdown-number" id="minutes">00</span>
                                <span className="countdown-label-text">Minutes</span>
                            </div>
                            <div className="countdown-item">
                                <span className="countdown-number" id="seconds">00</span>
                                <span className="countdown-label-text">Seconds</span>
                            </div>
                        </div>
                    </div>

                    <div className="special-cta">
                        <button className="btn-special"><span>🛒 Grab This Deal Now!</span></button>
                        <button className="btn-notify"><span>🔔</span></button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/* <!-- Features Section --> */}
    <section className="features">
        <h2 className="section-title">Why We're Special ✨</h2>
        <p className="section-subtitle">Discover what makes our bakery a sweet paradise</p>
        <div className="features-grid">
            <div className="feature-card">
                <svg className="feature-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="40" fill="#FFD4C4"/>
                    <path d="M30 45L45 60L70 35" stroke="#8DC4B2" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h3>Freshly Baked Daily</h3>
                <p>Every treat is made fresh each morning with love and the finest ingredients</p>
            </div>
            <div className="feature-card">
                <svg className="feature-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 20L60 45H80L65 58L72 83L50 68L28 83L35 58L20 45H40L50 20Z" fill="#FFB8D2"/>
                </svg>
                <h3>Instagram-Worthy</h3>
                <p>Our kawaii creations are almost too cute to eat (but definitely too delicious not to!)</p>
            </div>
            <div className="feature-card">
                <svg className="feature-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="35" cy="40" r="20" fill="#B8E6D5"/>
                    <circle cx="65" cy="40" r="20" fill="#D4C5F9"/>
                    <circle cx="50" cy="60" r="20" fill="#FFB4A2"/>
                </svg>
                <h3>Custom Orders</h3>
                <p>Special occasion? We'll create the perfect custom treats for your celebration</p>
            </div>
        </div>
    </section>

    {/* <!-- Menu Section --> */}
    <section className="menu" id="menu">
        <div className="menu-container">
            <h2 className="section-title">Our Sweet Menu 🧁</h2>
            <p className="section-subtitle">Handcrafted with love and a sprinkle of magic</p>
            <div className="menu-grid">
                <div className="menu-item">
                    <div className="menu-item-image">
                        <img src="images/rainbow-cupcakes.jpg" alt="Rainbow Cupcakes" />
                        <div className="menu-item-overlay"></div>
                        <span className="menu-item-badge">⭐ Bestseller</span>
                    </div>
                    <div className="menu-item-content">
                        <div className="menu-item-header">
                            <h3>Rainbow Dream Cupcakes</h3>
                            <span className="menu-item-price">$4.50</span>
                        </div>
                        <p>Fluffy vanilla cake topped with swirled rainbow buttercream, edible glitter, and a cherry on top. Pure kawaii magic!</p>
                        <div className="menu-item-tags">
                            <span className="tag">🌈 Colorful</span>
                            <span className="tag">✨ Gluten-Free</span>
                        </div>
                        <button className="add-to-cart"><span>Add to Cart ♡</span></button>
                    </div>
                </div>

                <div className="menu-item">
                    <div className="menu-item-image">
                        <img src="images/glazed-donuts.jpg" alt="Glazed Donuts" />
                        <div className="menu-item-overlay"></div>
                        <span className="menu-item-badge">🍓 Fresh Today</span>
                    </div>
                    <div className="menu-item-content">
                        <div className="menu-item-header">
                            <h3>Strawberry Glazed Donuts</h3>
                            <span className="menu-item-price">$3.50</span>
                        </div>
                        <p>Soft and fluffy donuts with sweet strawberry glaze and rainbow sprinkles. A breakfast favorite!</p>
                        <div className="menu-item-tags">
                            <span className="tag">🍓 Berry Fresh</span>
                        </div>
                        <button className="add-to-cart"><span>Add to Cart ♡</span></button>
                    </div>
                </div>

                <div className="menu-item">
                    <div className="menu-item-image">
                        <img src="images/french-macarons.jpg" alt="French Macarons" />
                        <div className="menu-item-overlay"></div>
                    </div>
                    <div className="menu-item-content">
                        <div className="menu-item-header">
                            <h3>Pastel Macarons</h3>
                            <span className="menu-item-price">$2.50</span>
                        </div>
                        <p>Delicate French macarons in lavender, rose, and mint flavors with creamy fillings</p>
                        <div className="menu-item-tags">
                            <span className="tag">🇫🇷 French</span>
                            <span className="tag">💜 Lavender</span>
                        </div>
                        <button className="add-to-cart"><span>Add to Cart ♡</span></button>
                    </div>
                </div>

                <div className="menu-item">
                    <div className="menu-item-image">
                        <img src="images/chocolate-cookies.jpg" alt="Chocolate Cookies" />
                        <div className="menu-item-overlay"></div>
                    </div>
                    <div className="menu-item-content">
                        <div className="menu-item-header">
                            <h3>Choco Chip Cookies</h3>
                            <span className="menu-item-price">$2.00</span>
                        </div>
                        <p>Classic chocolate chip cookies, perfectly crispy on edges and chewy in the center</p>
                        <div className="menu-item-tags">
                            <span className="tag">🍪 Classic</span>
                        </div>
                        <button className="add-to-cart"><span>Add to Cart ♡</span></button>
                    </div>
                </div>

                <div className="menu-item">
                    <div className="menu-item-image">
                        <img src="images/decorated-cake.jpg" alt="Decorated Cake" />
                        <div className="menu-item-overlay"></div>
                        <span className="menu-item-badge">💝 Custom</span>
                    </div>
                    <div className="menu-item-content">
                        <div className="menu-item-header">
                            <h3>Kawaii Birthday Cake</h3>
                            <span className="menu-item-price">$45.00</span>
                        </div>
                        <p>Custom-designed celebration cake with your choice of flavors and adorable decorations</p>
                        <div className="menu-item-tags">
                            <span className="tag">🎂 Custom</span>
                            <span className="tag">💕 Pre-Order</span>
                        </div>
                        <button className="add-to-cart"><span>Pre-Order Now ♡</span></button>
                    </div>
                </div>

                <div className="menu-item">
                    <div className="menu-item-image">
                        <img src="images/brownies.jpg" alt="Brownies" />
                        <div className="menu-item-overlay"></div>
                        <span className="menu-item-badge">🍫 Fudgy</span>
                    </div>
                    <div className="menu-item-content">
                        <div className="menu-item-header">
                            <h3>Happy Face Brownies</h3>
                            <span className="menu-item-price">$3.00</span>
                        </div>
                        <p>Rich, fudgy brownies topped with cream cheese frosting and a sweet smile</p>
                        <div className="menu-item-tags">
                            <span className="tag">😊 Happy</span>
                            <span className="tag">🍫 Rich</span>
                        </div>
                        <button className="add-to-cart"><span>Add to Cart ♡</span></button>
                    </div>
                </div>
            </div>
        </div>
    </section>

      


    </>
  )
}

export default Menu
