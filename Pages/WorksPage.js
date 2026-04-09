function WorksPage({ setPage }) {
	const [activeGenre, setActiveGenre] = useState('all')

	const shownGenres =
		activeGenre === 'all' ? GENRES : GENRES.filter((g) => g.id === activeGenre)

	return (
		<div className="works-page">
			<div className="works-hero">
				<div className="works-hero-inner">
					<div className="works-author-badge" onClick={() => setPage('person')}>
						<span>📖 {WRITER.name}</span>
						<small>← Биографияга кайтуу</small>
					</div>
					<h1>Чыгармалар жана мурас</h1>
					<p>
						Бардык жанрлардагы чыгармалар — повесттер, романдар, пьесалар,
						аңгемелер жана сценарийлер
					</p>
				</div>
			</div>

			<div className="genres-nav">
				<div className="genres-nav-inner">
					<button
						className={`genre-tab${activeGenre === 'all' ? ' active' : ''}`}
						onClick={() => setActiveGenre('all')}
					>
						Баары ({GENRES.reduce((s, g) => s + g.works.length, 0)})
					</button>
					{GENRES.map((g) => (
						<button
							key={g.id}
							className={`genre-tab${activeGenre === g.id ? ' active' : ''}`}
							onClick={() => setActiveGenre(g.id)}
						>
							{g.icon} {g.title} ({g.works.length})
						</button>
					))}
				</div>
			</div>

			<div className="works-content">
				{shownGenres.map((genre, gi) => (
					<div
						key={genre.id}
						className="genre-section fade-up"
						style={{ animationDelay: `${gi * 0.1}s` }}
					>
						<div className="genre-header">
							<div className="genre-icon">{genre.icon}</div>
							<h2 className="genre-title">{genre.title}</h2>
							<span className="genre-count">{genre.works.length} чыгарма</span>
						</div>
						<div className="works-grid">
							{genre.works.map((w, wi) => (
								<div key={wi} className="work-card">
									<div className="work-year">{w.year}</div>
									<div className="work-title">{w.title}</div>
									<div className="work-excerpt">{w.excerpt}</div>
									<div className="work-tags">
										{w.tags.map((t, ti) => (
											<span key={ti} className="work-chip">
												{t}
											</span>
										))}
									</div>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
