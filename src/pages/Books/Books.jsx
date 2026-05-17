import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { useState } from "react";
import ListedRead from "../../components/ListedBooks/ListedRead";
import ListedWish from "../../components/ListedBooks/ListedWish";

const Books = () => {
    const [sortingBooks, setSortingBooks] = useState("");
    console.log(sortingBooks);
  return (
    <div className="container mx-auto my-5 px-4 lg:px-0">
        <div className="bg-base-200 py-8 rounded-2xl mb-8 mt-4">
            <h1 className="text-3xl font-bold text-center">Books</h1>
        </div>
        <div className="flex justify-center mb-8">
      <div className="dropdown dropdown-bottom">
        <div tabIndex={0} role="button" className="btn bg-[#23BE0A] hover:bg-green-600 text-white font-bold px-6">
        Sort By {sortingBooks && `: ${sortingBooks}`} <span className="ml-2">▼</span>
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow-sm"
        >
          <li onClick={()=> setSortingBooks('pages')}>
            <a>Number of pages</a>
          </li>
          <li onClick={()=> setSortingBooks('rating')}>
            <a>Rating</a>
          </li>
        </ul>
      </div>
      </div>

      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          <ListedRead sortingBooks={sortingBooks}></ListedRead>
        </TabPanel>
        <TabPanel>
          <ListedWish sortingBooks={sortingBooks}></ListedWish>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Books;
