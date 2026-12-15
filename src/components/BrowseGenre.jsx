import { Link } from "react-router-dom";

const BrowseGenre = () => {
	const genres = [
		{
			name: "Science Fiction",
			description: "Explore distant worlds and the future.",
			path: "/items?genre=sci-fi",
		},
		{
			name: "Fantasy",
			description: "Discover magic and legendary adventures.",
			path: "/items?genre=fantasy",
		},
		{
			name: "Mystery",
			description: "Uncover secrets and solve mysteries.",
			path: "/items?genre=mystery",
		},
		{
			name: "Classics",
			description: "Timeless stories that never fade.",
			path: "/items?genre=classics",
		},
		{
			name: "Romance",
			description:
				"Heartfelt stories of love, passion, and unforgettable connections.",
			path: "/items?genre=romance",
		},
		{
			name: "Horror",
			description: "Dark tales of terror, suspense, and the supernatural.",
			path: "/items?genre=horror",
		},
		{
			name: "Religion",
			description: "Explore faith, spirituality, and the meaning of belief.",
			path: "/items?genre=religion",
		},
		{
			name: "History",
			description:
				"Discover the people, events, and moments that shaped our world.",
			path: "/items?genre=history",
		},
	];
	return (
		<section className="container my-5">
			<div className="d-flex justify-content-between align-items-end mb-4">
				<div>
					<p className="text-uppercase text-muted small fw-semibold mb-2">
						Find your next read
					</p>

					<h2 className="fw-bold mb-0">Browse by genre</h2>
				</div>

				<a href="/items" className="text-dark text-decoration-none">
					View all books →
				</a>
			</div>

			<div className="row g-3">
				{genres.map((genre) => (
					<div className="col-6 col-md-3" key={genre.name}>
						<Link to={genre.path} className="text-decoration-none">
							<div className="card h-100 border-0 shadow-sm rounded-4">
								<div className="card-body p-4">
									<h5 className="fw-bold text-dark">{genre.name}</h5>

									<p className="text-muted small mb-0">{genre.description}</p>
								</div>
							</div>
						</Link>
					</div>
				))}
			</div>
		</section>
	);
};

export default BrowseGenre;
