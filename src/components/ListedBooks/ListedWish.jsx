import { use } from "react";
import { BookContext } from "../../Context/BookContext";
import ListedBookCard from "./ListedBookCard";
import { useEffect, useState } from "react";

const ListedWish = ({sortingBooks}) => {
  const { wishList } = use(BookContext);

   const [filteredWishList, setFilteredWishList] = useState(wishList);
  
      useEffect(() => {
          if(sortingBooks){
              if(sortingBooks === 'pages'){
                  const sortedReadList = [...wishList].sort((a, b) => b.totalPages - a.totalPages);
                  setFilteredWishList(sortedReadList);
              }
              else if(sortingBooks === 'rating'){
                  const sortedReadList = [...wishList].sort((a, b) => b.rating - a.rating);
                  setFilteredWishList(sortedReadList);
              }
          }
        }, [sortingBooks,wishList]);

  if (filteredWishList.length === 0) {
    return (
      <div className="h-[50vh] bg-gray-100 flex items-center justify-center">
        <h1 className="text-3xl font-bold text-center ">
          No Wish List Data Found 
        </h1>
      </div>
    );
  }
  return (
    <div className="mt-8 flex flex-col items-center">
      {filteredWishList.map((book) => (
        <ListedBookCard key={book.bookId} book={book}></ListedBookCard>
      ))}
    </div>
  );
};

export default ListedWish;
