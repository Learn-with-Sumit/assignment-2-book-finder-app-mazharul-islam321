/* eslint-disable react/prop-types */
import FavouriteIcon from "../../../icons/FavouriteIcon";

const FavouriteButton = ({ id, isFavourite, handleFavourite }) => {
	return (
		<button
			onClick={() => handleFavourite(id)}
			className={`flex min-w-[132px] items-center justify-center gap-1 rounded-md py-1.5  transition-all  lg:py-1.5 ${
				isFavourite
					? "bg-[#DC2954]/[14%] text-[#DC2954] hover:bg-[#DC2954]/[24%]"
					: "bg-[#1C4336]/[14%] text-[#1C4336] hover:bg-[#1C4336]/[24%]"
			}  `}
		>
			<FavouriteIcon isTrue={isFavourite} />
			Favourite
		</button>
	);
};

export default FavouriteButton;
