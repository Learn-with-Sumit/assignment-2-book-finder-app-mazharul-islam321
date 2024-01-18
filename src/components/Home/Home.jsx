import BookList from "./BodyPart/BookList";
import BookSearchHeader from "./HeaderPart/BookSearchHeader";
import { bookList } from "../../fakeData/fakeData";
import { useState } from "react";

const Home = () => {
	const [bookLists, setBookLists] = useState(bookList);

	const handleSearch = (e) => {
		const filteredResults = bookLists.filter((book) =>
			book.name
				.toLocaleLowerCase()
				.includes(e.target.value.toLocaleLowerCase())
		);

		if (e.target.value === "") {
			setBookLists(bookList);
		} else {
			setBookLists([...filteredResults]);
		}
	};

	const handleFavourite = (id) => {
		setBookLists(
			bookLists.map((book) => {
				if (book.id === id) {
					return {
						...book,
						isFavourite: !book.isFavourite,
					};
				}
				return book;
			})
		);
	};

	const handleSort = (e) => {
		const value = e.target.value;

		if (value === "name_asc") {
			const sortedAscendingOrder = [...bookLists].sort((a, b) =>
				a.name.localeCompare(b.name)
			);
			setBookLists(sortedAscendingOrder);
		} else if (value === "name_desc") {
			const sortedDescendingOrder = [...bookLists].sort((a, b) =>
				b.name.localeCompare(a.name)
			);
			setBookLists(sortedDescendingOrder);
		} else if (value === "year_asc") {
			const sortedAscendingOrder = [...bookLists].sort(
				(a, b) => new Date(a.publish) - new Date(b.publish)
			);
			setBookLists(sortedAscendingOrder);
		} else if (value === "year_desc") {
			const sortedDescendingOrder = [...bookLists].sort(
				(a, b) => new Date(b.publish) - new Date(a.publish)
			);
			setBookLists(sortedDescendingOrder);
		}
	};

	return (
		<main className="my-10 lg:my-14">
			<BookSearchHeader
				handleSearch={handleSearch}
				handleSort={handleSort}
			/>
			<BookList bookList={bookLists} handleFavourite={handleFavourite} />
		</main>
	);
};

export default Home;
