import dune from "../assets/books/dune.jpg";
import messiah from "../assets/books/messiah.jpg";
import cod from "../assets/books/cod.jpg";
import got from "../assets/books/got.jpg";
import clashOfKings from "../assets/books/a_clash_of_kings.jpg";
import sos from "../assets/books/sos.jpg";
import orange from "../assets/books/orange.jpeg";
import davinci from "../assets/books/davinci.jpeg";
import angels from "../assets/books/angels.jpeg";
import inferno from "../assets/books/inferno.jpeg";
import dracula from "../assets/books/dracula.jpg";
import frankenstein from "../assets/books/frankenstein.jpg";
import theShining from "../assets/books/theShining.jpeg";
import prideAndPrejudice from "../assets/books/prideAndPrejudice.jpg";
import gatsby from "../assets/books/gatsby.jpg";
import moby from "../assets/books/moby.jpg";
import dorian from "../assets/books/dorian.jpeg";
import meBeforeYou from "../assets/books/meBeforeYou.jpg";

import notebook from "../assets/books/notebook.jpg";
import stars from "../assets/books/stars.jpeg";
import bible from "../assets/books/bible.jpeg";
import quran from "../assets/books/quran.jpg";

import confessions from "../assets/books/confessions.jpg";

import rome from "../assets/books/rome.jpg";
import silk_roads from "../assets/books/silk_roads.jpg";
import french from "../assets/books/french.jpg";
import ancient from "../assets/books/ancient.jpg";

const books = [
	{
		id: 1,
		name: "Dune",
		description:
			"Set on the desert planet Arrakis, Dune follows Paul Atreides, whose family is given control of the planet, the source of the most valuable substance in the universe: spice. Amid political betrayal, religious prophecy, and conflict with the native Fremen, Paul discovers his extraordinary destiny.",
		rate: 4,
		author: "Frank Herber",
		image_url: dune,
		price: 30,
		inStock: 5,
		genre: "sci-fi",
	},
	{
		id: 2,
		name: "Dune Messiah",
		description:
			"Following the events of Dune, Paul Atreides has become Emperor and the figurehead of a massive religious movement. However, his victory comes at a terrible cost. The novel explores the consequences of power, the dangers of messianic figures, and Paul's struggle to escape the future he foresaw.",
		rate: 5,
		author: "Frank Herbert",
		image_url: messiah,
		price: 30,
		inStock: 10,
		genre: "sci-fi",
	},
	{
		id: 3,
		name: "Children of Dune",
		description:
			"Years later, Paul's children, Leto II and Ghanima, inherit a universe shaped by their father's legacy. As political conspiracies threaten the Atreides dynasty, Leto confronts a dangerous transformation that could determine the future of humanity for thousands of years.",
		rate: 5,
		author: "Frank Herbert",
		image_url: cod,
		price: 30,
		inStock: 5,
		genre: "sci-fi",
	},
	{
		id: 4,
		name: "A Game of Thrones",
		description:
			"In the land of Westeros, noble families compete for the Iron Throne while an ancient threat awakens beyond the Wall. The story follows the Stark family as they become entangled in political intrigue, betrayal, and a dangerous struggle for power.",
		rate: 4,
		author: "George R.R Martin",
		image_url: got,
		price: 35,
		inStock: 4,
		genre: "fantasy",
	},
	{
		id: 5,
		name: "Clash of Kings",
		description:
			"The Seven Kingdoms descend into civil war as several rival kings claim the throne. Meanwhile, Daenerys Targaryen begins building her power across the sea, and mysterious forces emerge in the North. Alliances shift, ambitions grow, and the war threatens to consume the realm.",
		rate: 4,
		author: "George R.R Martin",
		image_url: clashOfKings,
		price: 35,
		inStock: 10,
		genre: "fantasy",
	},
	{
		id: 6,
		name: "A Storm of Swords ",
		description:
			"As the War of the Five Kings reaches its most brutal stage, betrayals, unexpected alliances, and shocking events reshape the fate of Westeros. Across the sea, Daenerys continues her rise, while the threat beyond the Wall becomes increasingly dangerous.",
		rate: 5,
		author: "George R.R Martin",
		image_url: sos,
		price: 35,
		inStock: 10,
		genre: "fantasy",
	},
	{
		id: 7,
		name: "A Clockwork Orange",
		description:
			"In a dystopian future, Alex, a violent young delinquent, leads a gang responsible for brutal acts of crime. After being imprisoned, he undergoes an experimental treatment designed to eliminate his capacity for violence, raising disturbing questions about free will, morality, and the nature of humanity.",
		rate: 5,
		author: "Anthony Burgess",
		image_url: orange,
		price: 20,
		inStock: 10,
		genre: "sci-fi",
	},
	{
		id: 8,
		name: "The Davinci Code",
		description:
			"When a curator is murdered inside the Louvre Museum, symbologist Robert Langdon is drawn into a mysterious investigation involving cryptic clues, secret societies, and hidden religious history. Alongside cryptologist Sophie Neveu, he uncovers a conspiracy that could challenge centuries of accepted beliefs.",
		rate: 3,
		author: "Dan Brown",
		image_url: davinci,
		price: 15,
		inStock: 10,
		genre: "mystery",
	},
	{
		id: 9,
		name: "Angels and Demons",
		description:
			"Harvard symbologist Robert Langdon is summoned to investigate the murder of a scientist connected to a secretive organization known as the Illuminati. As a powerful scientific discovery threatens Vatican City, Langdon races against time to uncover a conspiracy involving ancient symbols, religion, and science.",
		rate: 5,
		author: "Dan Brown",
		image_url: angels,
		price: 15,
		inStock: 10,
		genre: "mystery",
	},
	{
		id: 10,
		name: "Inferno",
		description:
			"Robert Langdon awakens in a hospital with no memory of how he arrived there. Pursued by mysterious enemies, he follows clues inspired by Dante's Divine Comedy to uncover a dangerous plan involving a global biological threat and the future of humanity.",
		rate: 3,
		author: "Dan Brown",
		image_url: inferno,
		price: 15,
		inStock: 10,
		genre: "mystery",
	},
	{
		id: 11,
		name: "Dracula",
		description:
			"Count Dracula leaves his Transylvanian castle to spread his dark influence across England. A group of determined people must uncover his secrets and stop his terrifying plans.",
		rate: 5,
		author: "Bram Stoker",
		image_url: dracula,
		price: 12,
		inStock: 8,
		genre: "horror",
	},
	{
		id: 12,
		name: "Frankenstein",
		description:
			"Victor Frankenstein creates a living being through a daring scientific experiment. Horrified by his creation, he abandons it, setting in motion a tragic story of loneliness, revenge, and responsibility.",
		rate: 4,
		author: "Mary Shelley",
		image_url: frankenstein,
		price: 14,
		inStock: 6,
		genre: "horror",
	},
	{
		id: 13,
		name: "The Shining",
		description:
			"Jack Torrance accepts a job as the winter caretaker of an isolated hotel. As the snow traps his family inside, the hotel's sinister forces begin to influence his mind.",
		rate: 4,
		author: "Stephen King",
		image_url: theShining,
		price: 18,
		inStock: 5,
		genre: "horror",
	},

	// CLASSICS
	{
		id: 15,
		name: "Pride and Prejudice",
		description:
			"Elizabeth Bennet navigates love, social expectations, and family life in nineteenth-century England. Her complicated relationship with the reserved Mr. Darcy challenges her first impressions.",
		rate: 4,
		author: "Jane Austen",
		image_url: prideAndPrejudice,
		price: 12,
		inStock: 10,
		genre: "classics",
	},
	{
		id: 16,
		name: "The Great Gatsby",
		description:
			"Nick Carraway becomes fascinated by the mysterious millionaire Jay Gatsby and his extravagant parties. Behind the glamour lies a tragic pursuit of love, wealth, and the American Dream.",
		rate: 3,
		author: "F. Scott Fitzgerald",
		image_url: gatsby,
		price: 11,
		inStock: 9,
		genre: "classics",
	},
	{
		id: 17,
		name: "Moby-Dick",
		description:
			"Captain Ahab commands the whaling ship Pequod on an obsessive hunt for the enormous white whale that once injured him. The voyage explores ambition, revenge, and humanity's struggle against nature.",
		rate: 3,
		author: "Herman Melville",
		image_url: moby,
		price: 16,
		inStock: 4,
		genre: "classics",
	},
	{
		id: 18,
		name: "The Picture of Dorian Gray",
		description:
			"Dorian Gray remains young and beautiful while a mysterious portrait bears the marks of his aging and corruption. His pursuit of pleasure leads him into a dark exploration of morality and vanity.",
		rate: 5,
		author: "Oscar Wilde",
		image_url: dorian,
		price: 13,
		inStock: 8,
		genre: "classics",
	},

	// ROMANCE
	{
		id: 20,
		name: "Me Before You",
		description:
			"An unexpected friendship develops between Louisa Clark and Will Traynor, a man whose life changed after an accident. Their connection transforms both of them and challenges their understanding of love and choice.",
		rate: 4,
		author: "Jojo Moyes",
		image_url: meBeforeYou,
		price: 17,
		inStock: 6,
		genre: "romance",
	},
	{
		id: 21,
		name: "The Notebook",
		description:
			"An elderly man reads a love story to a woman in a nursing home, recounting the passionate relationship between Noah and Allie. Their romance endures separation, time, and life's unexpected challenges.",
		rate: 4,
		author: "Nicholas Sparks",
		image_url: notebook,
		price: 15,
		inStock: 9,
		genre: "romance",
	},
	{
		id: 22,
		name: "The Fault in Our Stars",
		description:
			"Hazel Grace and Augustus Waters meet at a cancer support group and form a deep connection. Together, they discover love, hope, and meaning while facing the uncertainty of their lives.",
		rate: 4,
		author: "John Green",
		image_url: stars,
		price: 16,
		inStock: 5,
		genre: "romance",
	},

	// RELIGION
	{
		id: 23,
		name: "The Bible",
		description:
			"A collection of sacred texts central to Christianity, containing narratives, poetry, laws, prophecies, teachings, and accounts of the life of Jesus.",
		rate: 5,
		author: "Various Authors",
		image_url: bible,
		price: 20,
		inStock: 12,
		genre: "religion",
	},
	{
		id: 24,
		name: "The Quran",
		description:
			"The central religious text of Islam, believed by Muslims to be the revelation of God to the Prophet Muhammad. It contains spiritual guidance, moral teachings, and reflections on faith.",
		rate: 5,
		author: "Traditional attribution",
		image_url: quran,
		price: 18,
		inStock: 8,
		genre: "religion",
	},
	{
		id: 25,
		name: "The Confessions",
		description:
			"Augustine reflects on his early life, spiritual struggles, and conversion to Christianity. This influential work explores memory, morality, faith, and the search for truth.",
		rate: 4,
		author: "Augustine of Hippo",
		image_url: confessions,
		price: 14,
		inStock: 6,
		genre: "religion",
	},

	// HISTORY
	{
		id: 27,
		name: "SPQR: A History of Ancient Rome",
		description:
			"Mary Beard explores the rise of ancient Rome, from its early beginnings to the expansion of its empire. The book examines Roman politics, society, citizenship, and the people who shaped one of history's most influential civilizations.",
		rate: 5,
		author: "Mary Beard",
		image_url: rome,
		price: 18,
		inStock: 8,
		genre: "history",
	},
	{
		id: 28,
		name: "The Silk Roads",
		description:
			"Peter Frankopan presents a history of the world centered on the regions connecting Europe and Asia. Through trade, religion, empires, and cultural exchange, the book explores how these ancient routes shaped global civilization.",
		rate: 4,
		author: "Peter Frankopan",
		image_url: silk_roads,
		price: 20,
		inStock: 6,
		genre: "history",
	},
	{
		id: 29,
		name: "The French Revolution",
		description:
			"Thomas Carlyle recounts the dramatic events of the French Revolution, from the collapse of the monarchy to the rise of revolutionary movements. The book explores the political struggles and social upheaval that transformed France.",
		rate: 3,
		author: "Thomas Carlyle",
		image_url: french,
		price: 16,
		inStock: 5,
		genre: "history",
	},
	{
		id: 30,
		name: "The History of the Ancient World",
		description:
			"Susan Wise Bauer traces the development of early civilizations, including Mesopotamia, Egypt, China, Greece, and Rome. The book connects the rise of kingdoms, cultural achievements, and major events across the ancient world.",
		rate: 4,
		author: "Susan Wise Bauer",
		image_url: ancient,
		price: 22,
		inStock: 7,
		genre: "history",
	},
];

export default books;
