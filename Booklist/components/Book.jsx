import React from "react";

const Book = ({ bname, author, price, pic }) => {
  return (
    <div style={styles.card}>
      <img src={pic} alt={bname} style={styles.image} />

      <h3 style={styles.title}>{bname}</h3>

      <p style={styles.author}>{author}</p>

      <p style={styles.price}>₹{price}</p>

      <button style={styles.button}>
        Buy Now
      </button>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    textAlign: "center",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
    transition: "0.3s",
    cursor: "pointer",
  },

  image: {
    width: "120px",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },

  title: {
    color: "#2c3e50",
    fontSize: "20px",
  },

  author: {
    color: "gray",
    fontSize: "16px",
  },

  price: {
    color: "#27ae60",
    fontWeight: "bold",
    fontSize: "20px",
  },

  button: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default Book;