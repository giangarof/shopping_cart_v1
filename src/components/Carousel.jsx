import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Carousel = ({ books_carousel }) => {
	const navigate = useNavigate();
	const [activeIndex, setActiveIndex] = useState(0);

	if (!books_carousel.length) return null;

	const book = books_carousel[activeIndex];

	const previous = () => {
		setActiveIndex((prev) =>
			prev === 0 ? books_carousel.length - 1 : prev - 1,
		);
	};

	const next = () => {
		setActiveIndex((prev) =>
			prev === books_carousel.length - 1 ? 0 : prev + 1,
		);
	};
	return (
		<>
			<div className="container my-4">
				<div className="carousel slide">
					<div className="card border-0 shadow rounded-4 overflow-hidden">
						<div className="row g-0 align-items-center bg-light">
							<div className="col-md-7 p-4 p-lg-5">
								<span className="badge bg-dark mb-3">Featured Book</span>

								<h1 className="display-5 fw-bold">{book.name}</h1>

								<p className="text-muted mb-2">By {book.author}</p>

								<p className="text-warning mb-3">
									{"★".repeat(book.rate || 0)}
								</p>

								<p className="text-secondary">{book.description}</p>

								<button
									className="btn btn-dark rounded-pill px-4 mt-2"
									onClick={() => navigate(`/items/${book.id}`)}
								>
									Discover Book
								</button>
							</div>

							<div className="col-md-5 text-center p-4">
								<img
									src={book.image_url}
									alt={book.name}
									className="img-fluid"
									style={{
										height: "350px",
										objectFit: "contain",
									}}
								/>
							</div>
						</div>
					</div>

					<div className="d-flex justify-content-between align-items-center mt-3">
						<div className="d-flex gap-2">
							{books_carousel.map((item, index) => (
								<button
									key={item.id}
									className={`btn btn-sm ${
										index === activeIndex ? "btn-dark" : "btn-outline-secondary"
									}`}
									onClick={() => setActiveIndex(index)}
									aria-label={`Show ${item.name}`}
								/>
							))}
						</div>

						<div className="d-flex align-items-center gap-3">
							<span className="text-muted small">
								{activeIndex + 1} / {books_carousel.length}
							</span>

							<button
								className="btn btn-outline-dark btn-sm rounded-pill px-3"
								onClick={previous}
							>
								Previous
							</button>

							<button
								className="btn btn-dark btn-sm rounded-pill px-3"
								onClick={next}
							>
								Next
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Carousel;
