export default function Home() {
  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className="navbar" id="navbar">
        <div className="container">
          <a href="/" className="nav-logo">
            Brew <span>&</span> Beyond
          </a>
          <div className="nav-links">
            <a href="#products">Shop</a>
            <a href="#features">Process</a>
            <a href="#plans">Subscribe</a>
            <a href="#testimonials">Reviews</a>
            <a href="#plans" className="nav-cta">Get Started</a>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="hero section-pad" id="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-content">
              <div className="hero-badge">New Spring Collection</div>
              <h1>
                Coffee That<br />
                Tells a <em>Story</em>
              </h1>
              <p className="hero-desc">
                From the misty highlands of Ethiopia to your morning cup — we source, roast,
                and deliver the world&apos;s finest single-origin beans, fresh to your doorstep.
              </p>
              <div className="hero-actions">
                <a href="#plans" className="btn-primary">
                  Start Your Journey <span className="arrow">→</span>
                </a>
                <a href="#features" className="btn-secondary">
                  How It Works
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-card">
                <div className="hero-card-icon">☕</div>
                <h3>Ethiopian Yirgacheffe</h3>
                <p>Bright citrus notes with a floral honey finish. Altitude: 1,800m</p>
              </div>
              <div className="hero-float-badge top-right">
                <span className="emoji">⭐</span>
                <div>
                  <strong>4.9 Rating</strong>
                  <br />
                  <small style={{ opacity: 0.6 }}>2,400+ reviews</small>
                </div>
              </div>
              <div className="hero-float-badge bottom-left">
                <span className="emoji">🌍</span>
                <div>
                  <strong>12 Origins</strong>
                  <br />
                  <small style={{ opacity: 0.6 }}>Direct trade</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>50K+</h3>
              <p>Happy Subscribers</p>
            </div>
            <div className="stat-item">
              <h3>12</h3>
              <p>Origin Countries</p>
            </div>
            <div className="stat-item">
              <h3>98%</h3>
              <p>Satisfaction Rate</p>
            </div>
            <div className="stat-item">
              <h3>72hr</h3>
              <p>Farm to Cup</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="features section-pad" id="features">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Our Process</p>
            <h2 className="section-title">From Farm to Your Cup</h2>
            <p className="section-subtitle">
              Every bag tells the story of its origin — carefully sourced, expertly roasted,
              and delivered at peak freshness.
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌱</div>
              <h3>Ethically Sourced</h3>
              <p>
                We partner directly with smallholder farmers across 12 countries,
                paying 40% above fair-trade prices to ensure sustainable livelihoods.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔥</div>
              <h3>Small-Batch Roasted</h3>
              <p>
                Our master roasters craft each batch in small 15kg lots, ensuring
                precision and consistency in every single roast profile.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📦</div>
              <h3>Shipped Fresh</h3>
              <p>
                Roasted and packed within 24 hours, sealed in nitrogen-flushed bags
                to lock in flavor. Delivered to your door within 72 hours.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Flavor Matched</h3>
              <p>
                Take our taste quiz and we&apos;ll curate selections perfectly matched to
                your palate — from fruity and bright to deep and chocolatey.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">♻️</div>
              <h3>Zero Waste</h3>
              <p>
                100% compostable packaging, carbon-neutral shipping, and a tree planted
                for every subscription — coffee that cares for the planet.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Brew Guides</h3>
              <p>
                Each delivery includes origin stories, tasting notes, and step-by-step
                brew guides for pour-over, French press, espresso, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS ===== */}
      <section className="section-pad" id="products">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Our Collection</p>
            <h2 className="section-title">Curated Single Origins</h2>
            <p className="section-subtitle">
              Explore our rotating selection of the world&apos;s most exceptional coffees,
              each with a unique flavor profile.
            </p>
          </div>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-img">
                <span className="emoji">☕</span>
                <span className="product-tag">Best Seller</span>
              </div>
              <div className="product-body">
                <p className="product-origin">Ethiopia · Yirgacheffe</p>
                <h3>Sunrise Bloom</h3>
                <p>Bright citrus, jasmine florals, and a sweet honey finish. Light roast.</p>
                <div className="product-footer">
                  <span className="product-price">$18.90</span>
                  <button className="product-btn">Add to Bag</button>
                </div>
              </div>
            </div>
            <div className="product-card">
              <div className="product-img" style={{ background: 'linear-gradient(135deg, #2d1810, #1a0e08)' }}>
                <span className="emoji">🫘</span>
                <span className="product-tag">New Arrival</span>
              </div>
              <div className="product-body">
                <p className="product-origin">Colombia · Huila</p>
                <h3>Velvet Dusk</h3>
                <p>Rich dark chocolate, toasted almond, and caramel sweetness. Medium roast.</p>
                <div className="product-footer">
                  <span className="product-price">$21.50</span>
                  <button className="product-btn">Add to Bag</button>
                </div>
              </div>
            </div>
            <div className="product-card">
              <div className="product-img" style={{ background: 'linear-gradient(135deg, #4a2c1a, #2a1608)' }}>
                <span className="emoji">🍫</span>
                <span className="product-tag">Limited Edition</span>
              </div>
              <div className="product-body">
                <p className="product-origin">Guatemala · Antigua</p>
                <h3>Midnight Reserve</h3>
                <p>Bold smoky cocoa, dried fruit, and a spiced whiskey undertone. Dark roast.</p>
                <div className="product-footer">
                  <span className="product-price">$24.00</span>
                  <button className="product-btn">Add to Bag</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PLANS ===== */}
      <section className="plans section-pad" id="plans">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Subscriptions</p>
            <h2 className="section-title">Choose Your Ritual</h2>
            <p className="section-subtitle">
              Flexible plans that adapt to your coffee lifestyle. Pause, skip, or cancel anytime.
            </p>
          </div>
          <div className="plans-grid">
            <div className="plan-card">
              <p className="plan-name">Explorer</p>
              <p className="plan-price">$14 <span>/month</span></p>
              <p className="plan-desc">Perfect for the curious sipper</p>
              <ul className="plan-features">
                <li>1 bag per month (250g)</li>
                <li>Rotating single origins</li>
                <li>Tasting notes card</li>
                <li>Free shipping</li>
              </ul>
              <button className="plan-btn">Start Exploring</button>
            </div>
            <div className="plan-card featured">
              <p className="plan-name">Connoisseur</p>
              <p className="plan-price">$28 <span>/month</span></p>
              <p className="plan-desc">For the daily ritual devotee</p>
              <ul className="plan-features">
                <li>2 bags per month (250g each)</li>
                <li>Exclusive micro-lots</li>
                <li>Brew guide + origin story</li>
                <li>Priority shipping</li>
                <li>10% off shop purchases</li>
              </ul>
              <button className="plan-btn">Become a Connoisseur</button>
            </div>
            <div className="plan-card">
              <p className="plan-name">Roastmaster</p>
              <p className="plan-price">$48 <span>/month</span></p>
              <p className="plan-desc">The ultimate coffee experience</p>
              <ul className="plan-features">
                <li>4 bags per month (250g each)</li>
                <li>Rare auction lots included</li>
                <li>Monthly virtual cupping</li>
                <li>Express 24hr shipping</li>
                <li>20% off everything</li>
              </ul>
              <button className="plan-btn">Go All In</button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="testimonials section-pad" id="testimonials">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">What People Say</p>
            <h2 className="section-title">Loved by Coffee People</h2>
            <p className="section-subtitle">
              Join thousands of happy subscribers who&apos;ve transformed their morning ritual.
            </p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <blockquote>
                &ldquo;I&apos;ve tried dozens of subscriptions. Brew & Beyond is the only one that
                consistently blows my mind. The Ethiopian Yirgacheffe last month was life-changing.&rdquo;
              </blockquote>
              <div className="testimonial-author">
                <div className="testimonial-avatar">S</div>
                <div>
                  <h4>Sarah K.</h4>
                  <p>Subscriber since 2024</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <blockquote>
                &ldquo;The packaging is beautiful, the beans are insanely fresh, and the brew guides
                actually taught me how to make cafe-quality pour-overs at home.&rdquo;
              </blockquote>
              <div className="testimonial-author">
                <div className="testimonial-avatar">M</div>
                <div>
                  <h4>Marcus T.</h4>
                  <p>Connoisseur Plan</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <blockquote>
                &ldquo;Finally, a subscription that cares about farmers as much as flavor. The
                transparency about sourcing makes every cup feel meaningful.&rdquo;
              </blockquote>
              <div className="testimonial-author">
                <div className="testimonial-avatar">A</div>
                <div>
                  <h4>Anika R.</h4>
                  <p>Roastmaster Plan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section section-pad">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Ready?</p>
            <h2 className="section-title">Your Best Cup Awaits</h2>
            <p className="section-subtitle">
              Join 50,000+ coffee lovers who wake up to something extraordinary.
              First bag is on us — no strings attached.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a href="#plans" className="btn-primary">
              Claim Your Free Bag <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer" id="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>Brew <span>&</span> Beyond</h3>
              <p>
                Sourcing the world&apos;s finest coffee, one relationship at a time. Every
                cup supports sustainable farming and exceptional craftsmanship.
              </p>
            </div>
            <div className="footer-col">
              <h4>Shop</h4>
              <a href="#">All Coffee</a>
              <a href="#">Subscriptions</a>
              <a href="#">Gift Cards</a>
              <a href="#">Brewing Gear</a>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <a href="#">Our Story</a>
              <a href="#">Sourcing</a>
              <a href="#">Sustainability</a>
              <a href="#">Careers</a>
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Shipping Info</a>
              <a href="#">Returns</a>
              <a href="#">Contact Us</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Brew & Beyond. All rights reserved.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="Facebook">f</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
