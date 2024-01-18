/* eslint-disable react/prop-types */
import SearchBox from "./SearchBox";
import SortAndFilter from "./SortAndFilter";
import TrendingInfo from "./TrendingInfo";

const BookSearchHeader = ({ handleSearch, handleSort }) => {
	return (
		<header className="mb-8 lg:mb-10 mx-auto max-w-7xl">
			<div className="mx-auto flex items-end justify-between max-md:max-w-[95%] max-md:flex-col max-md:items-start max-md:space-y-4">
				<div>
					<TrendingInfo />
					<SearchBox handleSearch={handleSearch} />
				</div>

				<SortAndFilter handleSort={handleSort} />
			</div>
		</header>
	);
};

export default BookSearchHeader;
