/* eslint-disable react/prop-types */

const BookThumbnail = ({ img }) => {
	return (
		<div className="flex items-center justify-center rounded-md border border-[#324251]/30 bg-white h-60 p-4">
			<img className="max-w-[144px]" src={img} alt="book name" />
		</div>
	);
};

export default BookThumbnail;
