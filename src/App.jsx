import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./screen/Home";
import Items from "./screen/Items";
import Cart from "./screen/Cart";

import books from "./items/books";
import ItemDetails from "./screen/ItemDetails";

import { ToastContainer } from "react-toastify";
import { useState } from "react";
import Checkout from "./screen/Checkout";
import WishList from "./screen/WishList";
import Orders from "./screen/Orders";

function App() {
	const [cart, setCart] = useState([]);
	const [wishList, setWishList] = useState([]);
	const [orders, setOrders] = useState([]);
	const books_carousel = books.slice(0, 5);

	// calculate the total

	let sum = 0; // amount starts at 0
	let totalItems = 0; // total items starts with 0
	const tax_rate = 0.04; // estimated tax rate

	// loop over each item in the cart state
	for (const item of cart) {
		sum = sum + item.price * item.qty;
		totalItems = totalItems + item.qty;
	}

	const subtotal = sum; // before taxes
	const tax = subtotal * tax_rate; // calculate taxes
	const total = subtotal + tax; // total price incluiding taxes

	// SearchBar
	const [search, setSearch] = useState("");
	const [filteredBooks, setFilteredBooks] = useState(books);
	const handleSearch = (e) => {
		const { name, value } = e.target;
		setSearch(value);
		console.log(value);
		const filteredSearch = books.filter((book) =>
			book.name.toLowerCase().includes(search.toLowerCase()),
		);
		setFilteredBooks(filteredSearch);
	};

	return (
		<>
			<BrowserRouter>
				<ToastContainer position="top-right" autoClose={3000} theme="light" />
				<Routes>
					<Route path="/" element={<Layout />}>
						<Route
							index
							element={<Home books_carousel={books_carousel} books={books} />}
						/>
						<Route
							path="/items"
							element={
								<Items
									books={books}
									setSearch={setSearch}
									search={search}
									handleSearch={handleSearch}
									filteredBooks={filteredBooks}
								/>
							}
						/>
						<Route
							path="/items/:id"
							element={
								<ItemDetails
									books={books}
									setCart={setCart}
									setWishList={setWishList}
								/>
							}
						/>
						<Route
							path="/cart"
							element={
								<Cart
									cart={cart}
									setCart={setCart}
									totalItems={totalItems}
									total={total}
									tax={tax}
									subtotal={subtotal}
								/>
							}
						/>

						<Route
							path="/wishlist"
							element={
								<WishList
									cart={cart}
									setCart={setCart}
									wishList={wishList}
									setWishList={setWishList}
								/>
							}
						/>
						<Route
							path="/checkout"
							element={
								<Checkout
									cart={cart}
									setCart={setCart}
									totalItems={totalItems}
									total={total}
									subtotal={subtotal}
									tax={tax}
									orders={orders}
									setOrders={setOrders}
								/>
							}
						/>
						<Route path="/orders" element={<Orders orders={orders} />} />
					</Route>
				</Routes>
			</BrowserRouter>
		</>
	);
}

export default App;
