/* eslint-disable react/prop-types */
import BookInfo from "./BookInfo";
import BookThumbnail from "./BookThumbnail";

const BookItem = ({ bookList, handleFavourite }) => {
	return (
		<>
			{bookList.map(({ image, ...singleBook }) => (
				<div key={singleBook.id} className="space-y-3">
					<BookThumbnail img={image} />
					<BookInfo
						{...singleBook}
						handleFavourite={handleFavourite}
					/>
				</div>
			))}
		</>
	);
};

export default BookItem;
