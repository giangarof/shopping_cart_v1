import { useNavigate } from "react-router-dom";

const Cart = ({
	cart,
	setCart,
	total,
	tax,
	subtotal,
	totalItems,
	wishList,
}) => {
	const navigate = useNavigate();
	// if (cart.length === 0) {
	// 	return (
	// 		<div className="container my-5">
	// 			<div className="text-center py-5">
	// 				<h2 className="fw-bold">Your cart is empty</h2>
	// 				<p className="text-muted">
	// 					Looks like you haven't added any books yet.
	// 				</p>
	// 			</div>
	// 		</div>
	// 	);
	// }

	const increaseQTY = (id) => {
		setCart((prev) =>
			prev.map((item) =>
				item.id === id
					? { ...item, qty: Math.min(item.qty + 1, item.inStock) }
					: item,
			),
		);
	};
	const decreaseQTY = (id) => {
		setCart((prev) =>
			prev.map((item) =>
				item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item,
			),
		);
	};

	const removeItem = (id) => {
		setCart((prev) => prev.filter((item) => item.id != id));
	};

	return (
		<>
			<div className="container py-5">
				{/* Page heading */}
				<div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
					<div>
						<p className="text-uppercase text-muted small fw-semibold mb-2">
							Your collection
						</p>
						<h2 className="fw-bold mb-2">My Cart List</h2>
						<p className="text-muted mb-0">Items added to your cart</p>
					</div>
				</div>

				{cart.length === 0 ? (
					<>
						<div className="bg-white border rounded-4 text-center py-5 px-3">
							<h5 className="fw-semibold mb-2">Your cart list is empty</h5>
							<p className="text-muted mb-0">Add books you love.</p>
						</div>
					</>
				) : (
					<>
						<div className="row g-4">
							{/* Cart items */}
							<div className="col-lg-8">
								{cart.map((item) => (
									<div key={item.id} className="card mb-3 shadow-sm border-0">
										<div className="card-body">
											<div className="row align-items-center g-3">
												{/* Book image */}
												<div className="col-4 col-md-2">
													<img
														src={item.image_url}
														alt={item.name}
														className="img-fluid rounded"
														style={{
															height: "120px",
															width: "100%",
															objectFit: "contain",
														}}
													/>
												</div>

												{/* Book details */}
												<div className="col-8 col-md-4">
													<h5 className="mb-1">{item.name}</h5>
													<p className="text-muted mb-1">{item.author}</p>
													<p className="fw-semibold mb-0">
														${item.price.toFixed(2)}
													</p>
												</div>

												{/* Quantity controls */}
												<div className="col-6 col-md-3">
													<div className="d-flex align-items-center gap-2">
														<button
															className="btn btn-outline-secondary btn-sm"
															onClick={() => decreaseQTY(item.id)}
															disabled={item.qty <= 1}
														>
															−
														</button>

														<span className="fw-semibold">{item.qty}</span>

														<button
															className="btn btn-outline-secondary btn-sm"
															onClick={() => increaseQTY(item.id)}
															disabled={item.qty >= item.inStock}
														>
															+
														</button>
													</div>
												</div>

												{/* Subtotal and remove */}
												<div className="col-6 col-md-3 text-end">
													<p className="fw-bold mb-2">
														${(item.price * item.qty).toFixed(2)}
													</p>

													<button
														className="btn btn-link text-danger p-0"
														onClick={() => removeItem(item.id)}
													>
														Remove
													</button>
												</div>
											</div>
										</div>
									</div>
								))}
							</div>

							{/* Order summary */}
							<div className="col-lg-4">
								<div className="card border-0 shadow-sm">
									<div className="card-body">
										<h5 className="mb-3">Order Summary</h5>

										<div className="d-flex justify-content-between mb-2">
											<span>Total Items</span>
											<span>{totalItems}</span>
										</div>

										<div className="d-flex justify-content-between mb-3">
											<span>Subtotal</span>
											<span>${subtotal.toFixed(2)}</span>
										</div>

										<div className="d-flex justify-content-between mb-3">
											<span>Taxes</span>
											<span>${tax.toFixed(2)}</span>
										</div>

										<hr />

										<div className="d-flex justify-content-between fw-bold fs-5 mb-3">
											<span>Total</span>
											<span>${total.toFixed(2)}</span>
										</div>

										<button
											disabled={totalItems === 0}
											className="btn btn-dark w-100"
											onClick={() => navigate("/checkout")}
										>
											Proceed to Checkout
										</button>
									</div>
								</div>
							</div>
						</div>
					</>
				)}
			</div>
		</>
	);
};

export default Cart;
