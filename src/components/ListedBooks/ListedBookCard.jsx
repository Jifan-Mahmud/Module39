import { Link } from "react-router";
import { FaMapMarkerAlt, FaUserFriends, FaRegFileAlt } from "react-icons/fa";

const ListedBookCard = ({ book }) => {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 border border-gray-200 rounded-2xl w-full mb-6">
      {/* Image container */}
      <div className="bg-gray-100 rounded-xl p-8 flex items-center justify-center md:w-64 shrink-0">
        <img className="h-48 object-cover rounded-md shadow-sm" src={book.image} alt={book.bookName} />
      </div>

      {/* Details container */}
      <div className="flex flex-col justify-between flex-1">
        <div>
          <h2 className="text-3xl font-bold font-serif mb-2 text-black">{book.bookName}</h2>
          <p className="text-lg text-gray-600 font-semibold mb-4">By : {book.author}</p>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="font-bold text-black">Tag</span>
            {book.tags.map((tag, index) => (
              <span key={index} className="bg-green-50 text-green-500 px-4 py-1.5 font-bold rounded-full text-sm">
                #{tag}
              </span>
            ))}
            <div className="flex items-center gap-2 text-gray-500 font-medium md:ml-2">
              <FaMapMarkerAlt /> Year of Publishing: {book.yearOfPublishing}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-gray-500 font-medium mb-4">
            <div className="flex items-center gap-2">
              <FaUserFriends /> Publisher: {book.publisher}
            </div>
            <div className="flex items-center gap-2">
              <FaRegFileAlt /> Page {book.totalPages}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 my-4"></div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-blue-50 text-blue-500 px-5 py-2 font-semibold rounded-full text-sm">
            Category: {book.category}
          </div>
          <div className="bg-orange-50 text-orange-400 px-5 py-2 font-semibold rounded-full text-sm">
            Rating: {book.rating}
          </div>
          <Link to={`/booksDetails/${book.bookId}`} className="bg-[#23BE0A] text-white px-6 py-2 font-bold rounded-full text-sm hover:bg-green-600 transition-colors">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListedBookCard;
