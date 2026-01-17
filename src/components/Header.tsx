export default function Header() {
  return (
    <header className="header">
      <nav className="header-nav">
        <h3 className="header-title">Free Your Soul</h3>
        <div className="nav-links">
          <button className=" nav-btn" typeof="submit">
            About
          </button>
          <button className=" nav-btn" typeof="submit">
            Contact
          </button>
          <button className="nav-btn" typeof="submit">
            Pricing
          </button>
        </div>
      </nav>
    </header>
  )
}
