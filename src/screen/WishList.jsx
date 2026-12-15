const WishList = ({ wishList, setWishList, cart, setCart }) => {
	const decreaseQTY = (id) => {
		setWishList((prev) =>
			prev.map((item) =>
				item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item,
			),
		);
	};
	const increaseQTY = (id) => {
		setWishList((prev) =>
			prev.map((item) =>
				item.id === id
					? { ...item, qty: Math.min(item.qty + 1, item.inStock) }
					: item,
			),
		);
	};

	const removeItem = (id) => {
		setWishList((prev) => prev.filter((item) => item.id != id));
	};

	const totalQTY = () => {
		let sum = 0;
		for (const item of wishList) {
			sum = sum + item.qty;
		}
		// console.log(sum)
		return sum;
	};

	const addToCart = (id) => {
		// check if id from wishlist exist in the cart
		const existingItem = wishList.find((item) => item.id === id);
		if (!existingItem) return;

		setCart((prev) => {
			// check if item exist in the cart

			const alreadyInCart = prev.find((item) => item.id === id);
			if (alreadyInCart) {
				return prev.map((item) =>
					item.id === id
						? {
								...item,
								qty: Math.min(item.qty + existingItem.qty, item.inStock),
							}
						: item,
				);
			}

			return [
				...prev,
				{
					...existingItem,
					qty: Math.min(existingItem.qty, existingItem.inStock),
				},
			];
		});

		// remove from wish list
		setWishList((prev) => prev.filter((item) => item.id !== id));
	};

	// Disable to add to cart if it does exceeds stock
	const wishlistStockStatus = wishList.map((item) => {
		const alreadyInCart = cart.find((book) => book.id === item.id);

		const remainingStock = item.inStock - (alreadyInCart?.qty || 0);

		return {
			id: item.id,
			remainingStock,
			exceedsStock: item.qty > remainingStock,
		};
	});

	return (
		<div className="container py-5">
			{/* Page heading */}
			<div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
				<div>
					<p className="text-uppercase text-muted small fw-semibold mb-2">
						Your collection
					</p>
					<h2 className="fw-bold mb-2">My Wish List</h2>
					<p className="text-muted mb-0">
						Keep track of the books you want to read next.
					</p>
				</div>

				<span className="badge bg-white text-dark border rounded-pill px-3 py-2">
					{wishList.length} {wishList.length === 1 ? "book" : "books"}
				</span>
				<span className="badge bg-white text-dark border rounded-pill px-3 py-2">
					{totalQTY()} {totalQTY() === 1 ? "item" : "items"}
				</span>
			</div>

			{wishList.length === 0 ? (
				<div className="bg-white border rounded-4 text-center py-5 px-3">
					<h5 className="fw-semibold mb-2">Your wish list is empty</h5>
					<p className="text-muted mb-0">
						Save books you love and find them here later.
					</p>
				</div>
			) : (
				<div className="row g-3">
					{wishList.map((item) => (
						<div className="col-12" key={item.id}>
							<div className="card border-0 shadow-sm rounded-4 overflow-hidden">
								<div className="card-body p-3 p-md-4">
									<div className="row align-items-center g-3">
										{/* Book cover */}
										<div className="col-4 col-sm-3 col-md-2">
											<div
												className="bg-light rounded-3 d-flex align-items-center justify-content-center p-2"
												style={{ height: "160px" }}
											>
												<img
													src={item.image_url}
													alt={item.name}
													className="img-fluid"
													style={{
														maxHeight: "100%",
														maxWidth: "100%",
														objectFit: "contain",
													}}
												/>
											</div>
										</div>

										{/* Book information */}
										<div className="col-8 col-sm-9 col-md-4">
											<p className="text-muted text-uppercase small mb-1">
												{item.genre}
											</p>

											<h5 className="fw-bold mb-1">{item.name}</h5>

											<p className="text-muted mb-3">by {item.author}</p>

											<h5 className="fw-semibold mb-0">
												${item.price.toFixed(2)}
											</h5>
										</div>

										{/* Quantity and add to cart */}
										<div className="col-7 col-md-3">
											<p className="small text-muted mb-2">Quantity</p>

											<div className="d-flex align-items-center gap-2">
												<button
													className="btn btn-outline-secondary "
													style={{ width: "34px", height: "34px", padding: 0 }}
													onClick={() => decreaseQTY(item.id)}
													disabled={item.qty <= 1}
													aria-label="Decrease quantity"
												>
													−
												</button>

												<span
													className="fw-semibold text-center"
													style={{ minWidth: "24px" }}
												>
													{item.qty}
												</span>

												<button
													className="btn btn-outline-secondary "
													style={{ width: "34px", height: "34px", padding: 0 }}
													onClick={() => increaseQTY(item.id)}
													// disabled={item.qty >= item.inStock}
													disabled={
														wishlistStockStatus.find(
															(book) => book.id === item.id,
														)?.exceedsStock
													}
													aria-label="Increase quantity"
												>
													+
												</button>
											</div>

											<button
												className="btn btn-dark w-100 mt-3"
												onClick={() => addToCart(item.id)}
												disabled={
													wishlistStockStatus.find(
														(book) => book.id === item.id,
													)?.exceedsStock
												}
											>
												Add to Cart
											</button>
										</div>

										{/* Subtotal and remove */}
										<div className="col-5 col-md-3 text-end">
											<p className="text-muted small mb-1">Subtotal</p>

											<h5 className="fw-bold mb-3">
												${(item.price * item.qty).toFixed(2)}
											</h5>

											<button
												className="btn btn-link text-danger text-decoration-none p-0 small"
												onClick={() => removeItem(item.id)}
											>
												Remove
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default WishList;
