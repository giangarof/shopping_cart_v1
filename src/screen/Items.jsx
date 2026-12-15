import { useNavigate, useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";

const Items = ({ books, search, setSearch, handleSearch, filteredBooks }) => {
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	// console.log(searchParams);
	const genre = searchParams.get("genre");
	// console.log(genre);

	const filtered = genre ? books.filter((book) => book.genre === genre) : books;

	const booksToDisplay = filtered.filter((book) =>
		book.name.toLowerCase().includes(search.toLowerCase()),
	);

	return (
		<>
			<div
				style={{
					background: "#faf9f6",
					minHeight: "100vh",
					padding: "48px 5%",
					fontFamily: "Inter, system-ui, sans-serif",
				}}
			>
				<div
					style={{
						maxWidth: "1200px",
						margin: "0 auto",
					}}
				>
					<div
						style={{
							textAlign: "center",
							marginBottom: "40px",
						}}
					>
						<p
							style={{
								fontSize: "12px",
								fontWeight: "600",
								letterSpacing: "3px",
								textTransform: "uppercase",
								color: "#a17b4b",
								marginBottom: "12px",
							}}
						>
							Discover your next read
						</p>

						<h1
							style={{
								fontSize: "clamp(32px, 4vw, 48px)",
								fontWeight: "700",
								letterSpacing: "-1.5px",
								color: "#25231f",
								margin: "0",
							}}
						>
							Available Items
						</h1>

						<p
							style={{
								color: "#858078",
								fontSize: "15px",
								marginTop: "14px",
							}}
						>
							Explore our collection of books
						</p>
					</div>
					<SearchBar
						books={books}
						setSearch={setSearch}
						search={search}
						handleSearch={handleSearch}
					/>
					<div
						style={{
							display: "grid",
							gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
							gap: "24px",
						}}
					>
						{booksToDisplay.map((book) => (
							<div
								key={book.id}
								style={{
									background: "#fff",
									borderRadius: "14px",
									overflow: "hidden",
									border: "1px solid #eeece7",
									boxShadow: "0 4px 16px rgba(35, 30, 20, 0.04)",
									display: "flex",
									flexDirection: "column",
									transition: "transform 0.2s ease, box-shadow 0.2s ease",
									minWidth: 0,
								}}
							>
								<div
									style={{
										background: "#f3f0e9",
										height: "280px",
										padding: "28px",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
									}}
								>
									<img
										src={book.image_url}
										alt={book.name}
										style={{
											width: "100%",
											height: "100%",
											objectFit: "contain",
											filter: "drop-shadow(0 8px 8px rgba(0,0,0,0.13))",
										}}
									/>
								</div>

								<div
									style={{
										padding: "22px",
										display: "flex",
										flexDirection: "column",
										flex: 1,
									}}
								>
									<p
										style={{
											fontSize: "12px",
											fontWeight: "600",
											color: "#a17b4b",
											textTransform: "uppercase",
											letterSpacing: "1px",
											margin: "0 0 10px",
										}}
									>
										{book.author}
									</p>

									<h3
										style={{
											fontSize: "19px",
											fontWeight: "650",
											lineHeight: "1.4",
											color: "#292720",
											// margin: "0 0 14px",
											minHeight: "53px",
										}}
									>
										{book.name}
									</h3>

									<div
										style={{
											display: "flex",
											alignItems: "center",
											gap: "8px",
											marginBottom: "22px",
										}}
									>
										<span
											style={{
												color: "#c18b3c",
												fontSize: "16px",
											}}
										>
											★
										</span>

										<span
											style={{
												fontSize: "14px",
												fontWeight: "600",
												color: "#37342e",
											}}
										>
											{book.rate}
										</span>

										<span
											style={{
												fontSize: "13px",
												color: "#aaa49b",
											}}
										>
											/ 5
										</span>
									</div>

									<button
										onClick={() => navigate(`/items/${book.id}`)}
										style={{
											marginTop: "auto",
											width: "100%",
											padding: "13px 16px",
											background: "#292720",
											color: "#fff",
											border: "1px solid #292720",
											borderRadius: "7px",
											fontSize: "14px",
											fontWeight: "600",
											letterSpacing: "0.2px",
											cursor: "pointer",
										}}
									>
										Go to product
										<span
											style={{
												marginLeft: "10px",
												fontSize: "16px",
											}}
										>
											→
										</span>
									</button>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</>
	);
};

export default Items;
