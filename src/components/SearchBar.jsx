import { useState } from "react";

const SearchBar = ({ books, search, setSearch, handleSearch }) => {
	return (
		<div className="container my-4">
			<div className="row justify-content-center">
				<div className="col-12 col-md-8 col-lg-6">
					<div className="input-group">
						<input
							type="text"
							className="form-control py-3 border-end-0"
							placeholder="Search by book title..."
							onChange={handleSearch}
							value={search}
							style={{
								borderRadius: "12px 0 0 12px",
								backgroundColor: "#fff",
							}}
						/>

						<button
							className="btn btn-dark px-4"
							type="button"
							style={{
								borderRadius: "0 12px 12px 0",
							}}
						>
							Search
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SearchBar;
