
function HomePage({ setPage }) {
	return (
		<div>
			{/* Hero */}
			<div className="hero">
				<div className="hero-bg" />
				<div className="hero-pattern" />
				<div className="hero-ornament" />
				<div className="hero-content fade-up">
					<div className="hero-badge">
						<div className="hero-badge-dot" />
						<span>Кыргыздын маданий казынасы</span>
					</div>
					<h1 className="hero-title">
						Байыркы <em>мурасты</em> бүгүнкү дүйнөгө жеткируу
					</h1>
					<p className="hero-subtitle">
						Кыргызстандын маданий байлыгы, инсандары, адабияты жана салт-санаасы
						— бир порталда
					</p>
					<button className="hero-cta" onClick={() => setPage('works')}>
						Чыгармаларды карап чыгуу
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
							<path
								d="M3 8h10M9 4l4 4-4 4"
								stroke="currentColor"
								strokeWidth="1.8"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</button>
				</div>
			</div>

			{/* Featured */}
			<div className="section">
				<div className="section-header">
					<h2 className="section-title">Айдалган материалдар</h2>
					<a className="section-more">Баары →</a>
				</div>
				<div className="featured-grid">
					{HOME_FEATURED.map((f, i) => (
						<div
							key={i}
							className={`feat-card ${f.size}`}
							onClick={() => f.toPage && setPage(f.toPage)}
						>
							<div className="feat-img-placeholder">{f.emoji}</div>
							<div className="feat-overlay">
								<span className="feat-tag">{f.tag}</span>
								<div className="feat-title-text">{f.title}</div>
								<div className="feat-meta">{f.meta}</div>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Quote */}
			<div className="quote-banner">
				<p className="quote-text">
					«Жерди сүй, эл сүй, адамды сүй — ошондо гана жашооңдун мааниси бар»
				</p>
				<div className="quote-author">— Чыңгыз Айтматов</div>
			</div>

			{/* Articles */}
			<div className="section">
				<div className="section-header">
					<h2 className="section-title">Маданий макалалар</h2>
					<a className="section-more">Баары →</a>
				</div>
				<div className="articles-grid">
					{ARTICLES.map((a, i) => (
						<div
							key={i}
							className="article-card fade-up"
							style={{ animationDelay: `${i * 0.07}s` }}
						>
							<div className="article-img">{a.icon}</div>
							<div className="article-body">
								<div className="article-tag">{a.tag}</div>
								<div className="article-title">{a.title}</div>
								<div className="article-desc">{a.desc}</div>
							</div>
							<div className="article-footer">
								<span className="article-date">{a.date}</span>
								<span className="article-read">Окуу →</span>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Categories */}
			<div className="cats-bar">
				<div className="cats-inner">
					{[
						'Баары',
						'Адабият',
						'Музыка',
						'Тарых',
						'Маданий мурас',
						'Кол өнөрчүлүк',
						'Кино',
						'Дин',
						'Спорт',
						'Архитектура',
					].map((c, i) => (
						<button key={i} className={`cat-chip${i === 0 ? ' active' : ''}`}>
							{c}
						</button>
					))}
				</div>
			</div>

			{/* Persons */}
			<div className="section">
				<div className="section-header">
					<h2 className="section-title">Көрүнүктүү инсандар</h2>
					<button className="section-more" onClick={() => setPage('person')}>
						Баары →
					</button>
				</div>
				<div className="persons-row">
					{PERSONS.map((p, i) => (
						<div
							key={i}
							className="person-card"
							onClick={() => p.page && setPage(p.page)}
						>
							<div className="person-avatar">{p.emoji}</div>
							<div className="person-name">{p.name}</div>
							<div className="person-role">{p.role}</div>
							<div className="person-years">{p.years}</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default HomePage
