import { useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
const ItemDetails = ({ books, setCart, setWishList }) => {
	const { id } = useParams();

	const item = books.find((book) => book.id === Number(id));

	const addToCart = (id) => {
		// check if book exist in the app
		const existingBook = books.find((book) => book.id === id);

		// using setCart to add items in the cart
		setCart((prev) => {
			// check if it is in the cart
			const alreadyInCart = prev.find((item) => item.id === id);

			// if it is already in cart, increase qty
			if (alreadyInCart) {
				return prev.map((item) =>
					item.id === id ? { ...item, qty: item.qty + 1 } : item,
				);
			}
			return [...prev, { ...existingBook, qty: 1 }];
		});
		toast.success("Item added to your cart");
	};

	const addToWishList = (id) => {
		// check if book exist in the app
		const existingBook = books.find((book) => book.id === id);

		// using setWishListto add items in the cart
		setWishList((prev) => {
			// check if it is in the cart
			const alreadyInWishList = prev.find((item) => item.id === id);

			// if it is already in cart, increase qty
			if (alreadyInWishList) {
				return prev.map((item) =>
					item.id === id ? { ...item, qty: item.qty + 1 } : item,
				);
			}
			return [...prev, { ...existingBook, qty: 1 }];
		});

		toast.success("Item added to your wish list");
	};
	return (
		<>
			<div className="container py-5">
				<div className="row g-5 align-items-start">
					{/* Book image */}
					<div className="col-md-5">
						<div className="bg-light rounded-4 p-4 text-center">
							<img
								src={item.image_url}
								alt={item.name}
								className="img-fluid"
								style={{
									maxHeight: "500px",
									objectFit: "contain",
								}}
							/>
						</div>
					</div>

					{/* Book information */}
					<div className="col-md-7">
						<h1 className="display-5 fw-bold mb-2">{item.name}</h1>

						<p className="fs-5 text-muted mb-3">By {item.author}</p>

						{/* Rating */}
						<div className="d-flex align-items-center gap-2 mb-4">
							<span className="text-warning fs-5">
								{"★".repeat(item.rate || 0)}
							</span>

							<span className="text-muted small">{item.rate} / 5</span>
						</div>

						{/* Stock */}
						{/* Stock status */}
						<div className="mb-3">
							{item.inStock === 0 ? (
								<span className="text-danger small fw-semibold">
									Out of stock - more coming soon
								</span>
							) : item.inStock < 5 ? (
								<span className="text-warning-emphasis small fw-semibold">
									Only {item.inStock} left in stock — more coming soon
								</span>
							) : (
								<span className="text-success small fw-semibold">
									In stock and ready to ship
								</span>
							)}
						</div>

						<hr className="my-4" />

						{/* Description */}
						<h5 className="fw-semibold mb-3">About this book</h5>

						<p className="text-secondary lh-lg">{item.description}</p>

						{/* Price */}
						<div className="my-4">
							<span className="text-muted small">Price</span>

							<h2 className="fw-bold mb-0">${item.price}</h2>
						</div>

						{/* Actions */}
						<div className="d-grid gap-3 d-sm-flex mt-4">
							<button
								className="btn btn-dark btn-lg px-4"
								onClick={() => addToCart(item.id)}
							>
								Add to cart
							</button>

							<button
								className="btn btn-outline-dark btn-lg px-4"
								onClick={() => addToWishList(item.id)}
							>
								Add to wish list
							</button>
						</div>

						{/* Additional information */}
						<div className="bg-light rounded-3 p-3 mt-4">
							<p className="mb-1 small fw-semibold">Product information</p>

							<p className="mb-0 text-muted small">Author: {item.author}</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default ItemDetails;
