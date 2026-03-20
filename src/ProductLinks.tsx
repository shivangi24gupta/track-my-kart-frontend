import React, { useState } from "react";

type Product = {
  title: string;
  link: string;
  description: string;
};

const styles: { [key: string]: React.CSSProperties } = {
  body: {
    fontFamily: "Arial, Helvetica, sans-serif",
    backgroundColor: "#f5f6fa",
    margin: 0,
    padding: "40px",
    minHeight: "100vh",
  },
  container: {
    maxWidth: "800px",
    margin: "auto",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
  },
  card: {
    background: "white",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    transition: "transform 0.2s ease",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  link: {
    textDecoration: "none",
    color: "#1e90ff",
  },
  desc: {
    color: "#555",
    marginTop: "6px",
  },
};

export default function ProductLinks() {
  const [products, setProducts] = useState<Product[]>([
    {
      title: "Sample product",
      link: "https://amzn.to/4rbrNOw",
      description: "Short description of Product 1.",
    },
  ]);

  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [description, setDescription] = useState("");
  const handleAddProduct = () => {
    if (!title || !link) return;

    const newProduct: Product = {
      title,
      link,
      description,
    };

    setProducts([newProduct, ...products]);

    // clear inputs
    setTitle("");
    setLink("");
    setDescription("");
  };
  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Our Products</h1>
        {/* INPUT FORM */}
        <div style={styles.card}>
          <input
            style={styles.input}
            placeholder="Product Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            style={styles.input}
            placeholder="Product Link"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
          <button style={styles.button} onClick={handleAddProduct}>
            Add Product
          </button>
        </div>

        {products.map((product, index) => (
          <div
            key={index}
            style={styles.card}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-3px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <div style={styles.title}>
              <a
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.link}
              >
                {product.title}
              </a>
            </div>
            <div style={styles.desc}>{product.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
