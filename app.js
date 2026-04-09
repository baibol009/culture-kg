const { useState, useEffect } = React;
function App() {
	const [page, setPage] = useState('home')

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}, [page])

	return (
		<div>
			<Navbar page={page} setPage={setPage} />
			{page === 'home' && <HomePage setPage={setPage} />}
			{page === 'person' && <PersonPage setPage={setPage} />}
			{page === 'works' && <WorksPage setPage={setPage} />}
			<Footer setPage={setPage} />
		</div>
	)
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
