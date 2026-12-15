const Orders = ({ orders }) => {
	return (
		<div className="container py-5">
			{/* Page heading */}
			<div className="mb-4">
				<p className="text-uppercase text-muted small fw-semibold mb-2">
					Your account
				</p>
				<h2 className="fw-bold mb-2">My Orders</h2>
				<p className="text-muted mb-0">
					Track your purchases and order details.
				</p>
			</div>

			{orders.length === 0 ? (
				<div className="bg-white border rounded-4 text-center py-5 px-3">
					<h5 className="fw-semibold mb-2">Your orders list is empty</h5>
					<p className="text-muted mb-0">
						Start buying to display your orders.
					</p>
				</div>
			) : (
				<div className="d-flex flex-column gap-4">
					{orders.map((order) => (
						<div
							key={order.order_id}
							className="card border rounded-4 shadow-sm"
						>
							<div className="card-body p-4">
								{/* Order header */}
								<div className="d-flex flex-column flex-md-row justify-content-between gap-3">
									<div>
										<p className="text-muted small mb-1">Order number</p>
										<h6 className="fw-bold mb-2">#{order.order_id}</h6>
										<p className="text-muted small mb-0">
											Placed on {order.order_date}
										</p>
										<p className="text-muted small mb-0">
											Estimated delivery {order.estimated_delivery}
										</p>
									</div>

									<div className="text-md-end">
										<span className="badge bg-warning-subtle text-warning-emphasis rounded-pill px-3 py-2">
											{order.order_status}
										</span>
										<h5 className="fw-bold mt-2 mb-0">
											${order.total.toFixed(2)}
										</h5>
									</div>
								</div>

								<hr className="my-4" />

								{/* Purchased books */}
								<h6 className="fw-semibold mb-3">
									Items ordered ({order.items.length})
								</h6>

								<div className="d-flex flex-column gap-3">
									{order.items.map((item) => (
										<div
											key={item.id}
											className="d-flex align-items-center gap-3"
										>
											<img
												src={item.image_url}
												alt={item.name}
												className="rounded-3"
												style={{
													width: "65px",
													height: "85px",
													objectFit: "cover",
												}}
											/>

											<div className="flex-grow-1">
												<h6 className="fw-semibold mb-1">{item.name}</h6>
												<p className="text-muted small mb-1">{item.author}</p>
												<p className="text-muted small mb-0">
													Qty: {item.qty ?? 1}
												</p>
											</div>

											<p className="fw-semibold mb-0">
												${item.price.toFixed(2)}
											</p>
										</div>
									))}
								</div>

								<hr className="my-4" />

								{/* Shipping information */}
								<div className="row g-4">
									<div className="col-12 col-md-6">
										<h6 className="fw-semibold mb-2">Shipping address</h6>
										<p className="text-muted small mb-0">
											{order.first_name} {order.last_name}
											<br />
											{order.address}
											<br />
											{order.city}, {order.state} {order.zip}
											<br />
											{order.country}
										</p>
									</div>

									<div className="col-12 col-md-6">
										<h6 className="fw-semibold mb-2">Payment method</h6>
										<p className="text-muted small mb-0">
											{order.payment_method === "card"
												? "Credit / Debit Card"
												: order.payment_method}
										</p>
									</div>
								</div>

								<div className="mt-4">
									<p className="text-muted small mb-0">
										Contact: {order.email}
									</p>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default Orders;
