import { Link } from "react-router-dom";

const Hero = () => {
	return (
		<section className="container my-4">
			<div
				className="rounded-4 p-4 p-md-5"
				style={{ backgroundColor: "#f5f0e8" }}
			>
				<div className="row align-items-center g-4">
					<div className="col-lg-7">
						<p
							className="text-uppercase fw-semibold small mb-3"
							style={{ letterSpacing: "3px", color: "#8b6b45" }}
						>
							Your next great read
						</p>

						<h1 className="display-3 fw-bold mb-3" style={{ color: "#29241f" }}>
							Stories worth getting lost in.
						</h1>

						<p className="fs-5 mb-4" style={{ color: "#6b6258" }}>
							Discover extraordinary worlds, unforgettable characters, and books
							that stay with you long after the last page.
						</p>

						<Link to="/items" className="btn btn-dark btn-lg rounded-pill px-4">
							Browse books
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
