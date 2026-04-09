function Footer({ setPage }) {
	return (
		<footer className="footer">
			<div className="footer-inner">
				<div className="footer-grid">
					<div>
						<div className="footer-brand">
							Culture <span>KG</span>
						</div>
						<p className="footer-desc">
							Кыргызстандын маданий мурасын, өнөрүн жана адабиятын сактап,
							жайылтуу максатындагы расмий маданий портал.
						</p>
					</div>
					<div className="footer-col">
						<h4>Бөлүмдөр</h4>
						<a onClick={() => setPage('home')}>Башкы бет</a>
						<a onClick={() => setPage('person')}>Инсандар</a>
						<a onClick={() => setPage('works')}>Чыгармалар</a>
						<a href="#">Маданий мурас</a>
					</div>
					<div className="footer-col">
						<h4>Тематика</h4>
						<a href="#">Адабият</a>
						<a href="#">Музыка</a>
						<a href="#">Кол өнөрчүлүк</a>
						<a href="#">Тарых</a>
					</div>
					<div className="footer-col">
						<h4>Байланыш</h4>
						<a href="#">info@culturekg.kg</a>
						<a href="#">Бишкек, Кыргызстан</a>
						<a href="#">+996 312 000 000</a>
					</div>
				</div>
				<div className="footer-bottom">
					<span>© 2026 Culture KG. Бардык укуктар корголгон.</span>
					<div className="footer-orn">
						<a href="#">☽</a>
						<a href="#">⚡</a>
						<a href="#">★</a>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer