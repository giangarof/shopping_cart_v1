import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Checkout = ({
	cart,
	setCart,
	total,
	tax,
	subtotal,
	totalItems,
	orders,
	setOrders,
}) => {
	const navigate = useNavigate();
	// const [order, setOrder] = useState([]);
	const [formData, setFormData] = useState({
		first_name: "",
		last_name: "",
		email: "",
		phone_number: "",
		address: "",
		city: "",
		state: "",
		zip: "",
		country: "",

		payment_method: "",
		cardholder_name: "",
		card_number: "",
		card_expiry: "",
		card_cvv: "",
	});

	const isCardValid =
		formData.cardholder_name.trim() !== "" &&
		formData.card_number.replace(/\s/g, "").length === 16 &&
		formData.card_expiry.trim().length === 5 &&
		formData.card_cvv.length >= 3;

	const onChange = (e) => {
		e.preventDefault();
		setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const deliveryDate = new Date();
		deliveryDate.setDate(deliveryDate.getDate() + 7);

		const estimatedDelivery = deliveryDate.toLocaleDateString("en-US", {
			month: "long",
			day: "numeric",
			year: "numeric",
		});
		const payload = {
			...formData,
			order_id: crypto.randomUUID(),
			items: [...cart],
			order_date: new Date().toLocaleDateString(),
			estimated_delivery: estimatedDelivery,
			order_status: "processing order",
			total: total,
		};
		setOrders((prev) => [...prev, payload]);
		setFormData({
			first_name: "",
			last_name: "",
			email: "",
			phone_number: "",
			address: "",
			city: "",
			state: "",
			zip: "",
			country: "",

			payment_method: "",
			cardholder_name: "",
			card_number: "",
			card_expiry: "",
			card_cvv: "",
		});
		setCart([]);
		navigate("/");
		toast.success("Order submitted successfully");
	};
	return (
		<>
			<div className="container py-5">
				<div className="mb-5">
					<p className="text-uppercase text-muted small mb-2">Your bookstore</p>
					<h1 className="fw-bold">Checkout</h1>
					<p className="text-muted">
						Almost there! Complete your details to place your order.
					</p>
				</div>

				<div className="row g-5">
					{/* Checkout form */}
					<div className="col-lg-7">
						<form onSubmit={handleSubmit}>
							{/* Contact information */}
							<section className="mb-5">
								<h4 className="fw-semibold mb-4">01. Contact information</h4>

								<div className="row g-3">
									<div className="col-md-6">
										<label htmlFor="firstName" className="form-label">
											First name
										</label>
										<input
											type="text"
											id="firstName"
											name="first_name"
											className="form-control form-control-lg"
											placeholder="First name"
											onChange={onChange}
											required
										/>
									</div>

									<div className="col-md-6">
										<label htmlFor="lastName" className="form-label">
											Last name
										</label>
										<input
											type="text"
											id="lastName"
											name="last_name"
											className="form-control form-control-lg"
											placeholder="Last name"
											onChange={onChange}
											required
										/>
									</div>

									<div className="col-12">
										<label htmlFor="email" className="form-label">
											Email address
										</label>
										<input
											type="email"
											id="email"
											name="email"
											className="form-control form-control-lg"
											placeholder="you@example.com"
											onChange={onChange}
											required
										/>
									</div>

									<div className="col-12">
										<label htmlFor="phone" className="form-label">
											Phone number
										</label>
										<input
											type="tel"
											id="phone"
											name="phone_number"
											className="form-control form-control-lg"
											placeholder="Your phone number"
											onChange={onChange}
											required
										/>
									</div>
								</div>
							</section>

							{/* Shipping address */}
							<section className="mb-5">
								<h4 className="fw-semibold mb-4">02. Shipping address</h4>

								<div className="row g-3">
									<div className="col-12">
										<label htmlFor="address" className="form-label">
											Street address
										</label>
										<input
											type="text"
											id="address"
											name="address"
											className="form-control form-control-lg"
											placeholder="123 Main Street"
											onChange={onChange}
											required
										/>
									</div>

									<div className="col-md-6">
										<label htmlFor="city" className="form-label">
											City
										</label>
										<input
											type="text"
											id="city"
											name="city"
											className="form-control form-control-lg"
											required
											onChange={onChange}
										/>
									</div>

									<div className="col-md-6">
										<label htmlFor="state" className="form-label">
											State / Province
										</label>
										<input
											type="text"
											id="state"
											name="state"
											className="form-control form-control-lg"
											required
											onChange={onChange}
										/>
									</div>

									<div className="col-md-6">
										<label htmlFor="zip" className="form-label">
											ZIP / Postal code
										</label>
										<input
											type="text"
											id="zip"
											name="zip"
											className="form-control form-control-lg"
											required
											onChange={onChange}
										/>
									</div>

									<div className="col-md-6">
										<label htmlFor="country" className="form-label">
											Country
										</label>
										<input
											id="country"
											name="country"
											className="form-control form-control-lg"
											required
											onChange={onChange}
										/>
									</div>
								</div>
							</section>

							{/* Payment method */}
							<section className="mb-5">
								<h4 className="fw-semibold mb-4">03. Payment method</h4>

								<div className="border rounded-3 p-3 mb-3">
									<div className="form-check">
										<input
											className="form-check-input"
											type="radio"
											name="payment_method"
											id="card"
											value="card"
											checked={formData.payment_method === "card"}
											onChange={onChange}
										/>
										<label className="form-check-label" htmlFor="card">
											Credit or debit card
										</label>
									</div>
								</div>

								{formData.payment_method === "card" && (
									<div className="border rounded p-3 mt-3 bg-light">
										<h6 className="mb-3">
											<i className="bi bi-credit-card me-2"></i>
											Credit Card Details
										</h6>

										<div className="mb-3">
											<label className="form-label">Cardholder Name</label>
											<input
												type="text"
												className="form-control"
												placeholder="Name on card"
												name="cardholder_name"
												value={formData.cardholder_name || ""}
												onChange={onChange}
											/>
										</div>

										<div className="mb-3">
											<label className="form-label">Card Number</label>
											<input
												type="text"
												className="form-control"
												placeholder="1234 5678 9012 3456"
												name="card_number"
												value={formData.card_number || ""}
												onChange={onChange}
												maxLength={19}
											/>
										</div>

										<div className="row">
											<div className="col-6 mb-3">
												<label className="form-label">Expiration Date</label>
												<input
													type="text"
													className="form-control"
													placeholder="MM/YY"
													name="card_expiry"
													value={formData.card_expiry || ""}
													onChange={onChange}
													maxLength={5}
												/>
											</div>

											<div className="col-6 mb-3">
												<label className="form-label">CVV</label>
												<input
													type="password"
													className="form-control"
													placeholder="123"
													name="card_cvv"
													value={formData.card_cvv || ""}
													onChange={onChange}
													maxLength={4}
												/>
											</div>
										</div>

										<div className="text-muted small">
											<i className="bi bi-lock-fill me-1"></i>
											This is a demo checkout. You will not be hacked.
										</div>
									</div>
								)}
							</section>

							<button
								type="submit"
								className="btn btn-dark btn-lg w-100 py-3"
								// disabled={totalItems === 0}
								disabled={
									!formData.payment_method ||
									totalItems === 0 ||
									(formData.payment_method === "card" && !isCardValid)
								}
							>
								Place order · ${total.toFixed(2)}
							</button>

							<p className="text-muted text-center small mt-3">
								By placing your order, you agree to our terms and conditions.
							</p>
						</form>
					</div>

					{/* Order summary */}
					<div className="col-lg-5">
						<div
							className="card border-0 shadow-sm rounded-4"
							style={{ backgroundColor: "#faf9f6" }}
						>
							<div className="card-body p-4">
								<h4 className="fw-semibold mb-4">Order summary</h4>

								{cart.map((item) => (
									<div key={item.id} className="d-flex gap-3 mb-4">
										<img
											src={item.image_url}
											alt={item.name}
											className="rounded"
											style={{
												width: "65px",
												height: "90px",
												objectFit: "contain",
												backgroundColor: "#fff",
											}}
										/>

										<div className="flex-grow-1">
											<h6 className="fw-semibold mb-1">{item.name}</h6>
											<p className="text-muted small mb-1">{item.author}</p>
											<p className="text-muted small mb-0">Qty: {item.qty}</p>
										</div>

										<div className="fw-semibold">
											${(item.price * item.qty).toFixed(2)}
										</div>
									</div>
								))}

								<hr />

								<div className="d-flex justify-content-between mb-3">
									<span className="text-muted">Total Items</span>
									<span>{totalItems}</span>
								</div>

								<div className="d-flex justify-content-between mb-2">
									<span className="text-muted">Subtotal</span>
									<span>${subtotal.toFixed(2)}</span>
								</div>

								<div className="d-flex justify-content-between mb-3">
									<span className="text-muted">Tax</span>
									<span>${tax.toFixed(2)}</span>
								</div>

								<hr />

								<div className="d-flex justify-content-between align-items-center">
									<span className="fw-semibold fs-5">Total</span>
									<span className="fw-bold fs-4">${total.toFixed(2)}</span>
								</div>

								<p className="text-muted small mt-3 mb-0">
									Shipping and final tax will be confirmed based on your
									delivery address.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Checkout;
