import Carousel from "../components/Carousel";
import Hero from "../components/Hero";
import BrowseGenre from "../components/BrowseGenre";

const Home = ({ books_carousel }) => {
	return (
		<>
			<Hero />
			<Carousel books_carousel={books_carousel} />
			<BrowseGenre />
		</>
	);
};

export default Home;
