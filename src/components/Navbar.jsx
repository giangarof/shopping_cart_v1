import { Link } from "react-router-dom";

function Navbar() {
	const links = [
		{ route: "/", name: "Home" },
		{ route: "/items", name: "Items" },
		{ route: "/cart", name: "Cart" },
		{ route: "/orders", name: "Orders" },
	];

	return (
		<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
			<div className="container">
				<Link className="navbar-brand fw-semibold" to="/">
					MyEcommerce
				</Link>

				{/* Mobile toggle */}
				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#mainNavbar"
					aria-controls="mainNavbar"
					aria-expanded="false"
					aria-label="Toggle navigation"
				>
					<span className="navbar-toggler-icon"></span>
				</button>

				{/* Navbar links */}
				<div className="collapse navbar-collapse" id="mainNavbar">
					<ul className="navbar-nav ms-auto align-items-lg-center">
						{links.map((link) =>
							link.name === "Cart" ? (
								<li className="nav-item dropdown" key={link.route}>
									<button
										className="nav-link dropdown-toggle"
										type="button"
										data-bs-toggle="dropdown"
										aria-expanded="false"
									>
										Cart
									</button>

									<ul className="dropdown-menu dropdown-menu-end">
										<li>
											<Link className="dropdown-item" to="/cart">
												My Cart
											</Link>
										</li>

										<li>
											<Link className="dropdown-item" to="/wishlist">
												Wish List
											</Link>
										</li>
									</ul>
								</li>
							) : (
								<li className="nav-item" key={link.route}>
									<Link className="nav-link" to={link.route}>
										{link.name}
									</Link>
								</li>
							),
						)}
					</ul>
				</div>
			</div>
		</nav>
	);
}

export default Navbar;
