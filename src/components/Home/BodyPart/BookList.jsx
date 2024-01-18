/* eslint-disable react/prop-types */
import BookItem from "./BookItem";

const BookList = ({ bookList, handleFavourite }) => {
	return (
		<div className="container mx-auto grid grid-cols-1 gap-8 max-w-7xl md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			<BookItem bookList={bookList} handleFavourite={handleFavourite} />
		</div>
	);
};

export default BookList;
