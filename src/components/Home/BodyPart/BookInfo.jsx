/* eslint-disable react/prop-types */
import star from "../../../assets/star.svg";
import CartIcon from "../../../icons/CartIcon";
import FavouriteButton from "./FavouriteButton";

const BookInfo = (props) => {
	const { id, name, author, price, rating, isFavourite, handleFavourite } =
		props;

	const stars = Array.from(Array(rating).keys());

	return (
		<div className="space-y-3">
			<h4 className="text-lg font-bold lg:text-xl">{name}</h4>

			<p className="text-xs lg:text-sm">
				By : <span>{author}</span>
			</p>

			<div className="flex items-center justify-between">
				<h4 className="text-lg font-bold lg:text-xl">${price}</h4>
				<div className="flex items-center space-x-1">
					{stars.map((_, index) => (
						<img key={index} src={star} alt="star" />
					))}
					<span className="text-xs lg:text-sm">({rating} Star)</span>
				</div>
			</div>

			<div className="flex items-center gap-3 text-xs lg:text-sm">
				<button className="flex min-w-[132px] items-center justify-center gap-1 rounded-md bg-[#1C4336] py-1.5 text-white transition-all hover:opacity-80 lg:py-1.5">
					<CartIcon />
					Add to Cart
				</button>

				<FavouriteButton
					id={id}
					isFavourite={isFavourite}
					handleFavourite={handleFavourite}
				/>
			</div>
		</div>
	);
};

export default BookInfo;
