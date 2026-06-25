import { useState } from "react";
import Book from "./Book";

import pic1 from "../assets/pic1.jpg";
import pic2 from "../assets/pic2.jpg";
import pic3 from "../assets/pic3.jpg";
import pic4 from "../assets/pic4.jpg";
import pic5 from "../assets/pic5.jpg";
import pic6 from "../assets/pic6.jpg";

const BookList = () => {
  const [search, setSearch] = useState("");

  const books = [
    {
      title: "WINGS OF FIRE",
      author: "A. P. J. Abdul Kalam",
      price: 550,
      pic: pic1,
    },
    {
      title: "The Little Prince",
      author: "Antoine de Saint-Exupéry",
      price: 375,
      pic: pic2,
    },
    {
      title: "The Complete Works",
      author: "William Shakespeare",
      price: 550,
      pic: pic3,
    },
    {
      title: "The Lord of the Rings",
      author: "J.R.R. Tolkien",
      price: 360,
      pic: pic4,
    },
    {
      title: "MY JOURNEY",
      author: "A. P. J. Abdul Kalam",
      price: 760,
      pic: pic5,
    },
    {
      title: "Harry Potter",
      author: "J.K. Rowling",
      price: 880,
      pic: pic6,
    },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1 style={styles.heading}>
        📚 React Book Store
      </h1>

      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search Books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />
      </div>

      <div style={styles.container}>
        {filteredBooks.map((book, index) => (
          <Book
            key={index}
            bname={book.title}
            author={book.author}
            price={book.price}
            pic={book.pic}
          />
        ))}
      </div>
    </>
  );
};

const styles = {
  heading: {
    textAlign: "center",
    color: "#2c3e50",
    marginTop: "20px",
  },

  searchContainer: {
    textAlign: "center",
    margin: "20px 0",
  },

  search: {
    width: "300px",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  container: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "30px",
    backgroundColor: "#f5f5f5",
  },
};

export default BookList;