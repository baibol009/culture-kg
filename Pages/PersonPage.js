function PersonPage({ setPage }) {
	return (
		<div className="person-page">
			<div className="person-hero">
				<div className="person-hero-inner">
					<div>
						<div className="person-portrait">{WRITER.portrait}</div>
					</div>
					<div className="person-info fade-up">
						<div className="person-label">{WRITER.label}</div>
						<h1 className="person-h1">{WRITER.name}</h1>
						<p className="person-dates">{WRITER.dates}</p>
						<div className="person-tags">
							{WRITER.tags.map((t, i) => (
								<span key={i} className="person-tag">
									{t}
								</span>
							))}
						</div>
						<p className="person-excerpt">{WRITER.excerpt}</p>
					</div>
				</div>
			</div>

			<div className="person-content">
				<div className="bio-section fade-up">
					{WRITER.bio.map((b, i) => (
						<div key={i}>
							<h2>{b.heading}</h2>
							<p>{b.text}</p>
						</div>
					))}
				</div>
				<aside className="bio-sidebar">
					<div className="sidebar-box">
						<h3>Маалымат</h3>
						{WRITER.facts.map(([label, val], i) => (
							<div key={i} className="sidebar-row">
								<span className="sidebar-label">{label}</span>
								<span className="sidebar-val">{val}</span>
							</div>
						))}
					</div>
					<div className="sidebar-box">
						<h3>Белгилүү чыгармалары</h3>
						<ul className="works-mini-list">
							{[
								'Жамийла',
								'Ак кеме',
								'Мезгил',
								'Кыямат',
								'Биринчи мугалим',
								'Кош бол, Гульсары!',
							].map((w, i) => (
								<li key={i} onClick={() => setPage('works')}>
									→ {w}
								</li>
							))}
						</ul>
					</div>
					<div className="sidebar-box">
						<h3>Сыйлыктары</h3>
						<ul className="works-mini-list">
							{[
								'Лениндик сыйлык (1963)',
								'СССР Мамл. сыйлыгы (×3)',
								'Кыргызстандын Баатыры',
								'ЮНЕСКО Медалы',
								'Ататүрк Эл аралык сыйлыгы',
							].map((s, i) => (
								<li key={i} style={{ cursor: 'default', color: 'var(--text)' }}>
									★ {s}
								</li>
							))}
						</ul>
					</div>
				</aside>
			</div>
		</div>
	)
}
