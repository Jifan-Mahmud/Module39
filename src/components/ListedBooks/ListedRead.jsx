import { useContext, useEffect, useState } from "react";
import { BookContext } from "../../Context/BookContext";
import ListedBookCard from "./ListedBookCard";

const ListedRead = ({ sortingBooks }) => {
    const { storeBook } = useContext(BookContext);
    const [filteredReadList, setFilteredReadList] = useState(storeBook);

    useEffect(() => {
        if(sortingBooks){
            if(sortingBooks === 'pages'){
                const sortedReadList = [...storeBook].sort((a, b) => b.totalPages - a.totalPages);
                console.log(sortedReadList)
                setFilteredReadList(sortedReadList);
            }
            else if(sortingBooks === 'rating'){
                const sortedReadList = [...storeBook].sort((a, b) => b.rating - a.rating);
                console.log(sortedReadList)
                setFilteredReadList(sortedReadList);
            }
        }
      }, [sortingBooks,storeBook]);
    
    if (filteredReadList.length === 0) {
    return (
      <div className="h-[50vh] bg-gray-100 flex items-center justify-center">
        <h1 className="text-3xl font-bold text-center ">
          No Read List Data Found 
        </h1>
      </div>
    );
  }

    return (
        <div className="mt-8 flex flex-col items-center">
            {
                filteredReadList.map((book) => (
                    <ListedBookCard key={book.bookId} book={book}></ListedBookCard>
                ))
            }
        </div>
    );
};

export default ListedRead;