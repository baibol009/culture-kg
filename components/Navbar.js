function Navbar({ page, setPage }) {
	const links = [
		{ id: 'home', label: 'Башкы бет' },
		{ id: 'person', label: 'Инсандар' },
		{ id: 'works', label: 'Чыгармалар' },
	]
	return (
		<nav className="navbar">
			<div className="nav-inner">
				<div className="nav-logo" onClick={() => setPage('home')}>
					<div className="nav-logo-icon">C</div>
					<span className="nav-logo-text">
						Culture <span>KG</span>
					</span>
				</div>
				<div className="nav-links">
					{links.map((l) => (
						<button
							key={l.id}
							className={`nav-link${page === l.id ? ' active' : ''}`}
							onClick={() => setPage(l.id)}
						>
							{l.label}
						</button>
					))}
				</div>
				<div className="nav-search">
					<input className="search-box" placeholder="Издөө..." />
				</div>
			</div>
		</nav>
	)
}
export default Navbar
