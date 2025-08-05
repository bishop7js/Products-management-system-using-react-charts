import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ProductSaleScreen = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Fashion");
  const [units, setUnits] = useState("");
  const [revenue, setRevenue] = useState("");
  const [productsList, setProductsList] = useState([]);
  const [filterTerm, setFilterTerm] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const newProduct = { name, category, units, revenue };
    setProductsList([...productsList, newProduct]);
    setName("");
    setCategory("Fashion");
    setUnits("");
    setRevenue("");
  };

  const filteredProducts = productsList.filter((item) =>
    item.name.toLowerCase().includes(filterTerm.toLowerCase())
  );

  const renderProductsList = () => {
    return (
      <div style={{ marginTop: "32px", maxWidth: "700px" }}>
        <h2 style={{ marginBottom: "16px", color: "#1769aa" }}>
          Products List
        </h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#f6fff6",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(23,105,170,0.08)",
          }}
        >
          <thead>
            <tr style={{ background: "#e0f2ff" }}>
              <th style={{ padding: "12px", textAlign: "left", color: "#1769aa" }}>
                Product
              </th>
              <th style={{ padding: "12px", textAlign: "left", color: "#1769aa" }}>
                Category
              </th>
              <th style={{ padding: "12px", textAlign: "left", color: "#1769aa" }}>
                Units Sold
              </th>
              <th style={{ padding: "12px", textAlign: "left", color: "#1769aa" }}>
                Revenue
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  style={{
                    padding: "16px",
                    textAlign: "center",
                    color: "#888",
                  }}
                >
                  No products yet.
                </td>
              </tr>
            ) : (
              filteredProducts.map((product, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #e0f2ff" }}>
                  <td style={{ padding: "10px 12px" }}>{product.name}</td>
                  <td style={{ padding: "10px 12px" }}>{product.category}</td>
                  <td style={{ padding: "10px 12px" }}>{product.units}</td>
                  <td style={{ padding: "10px 12px" }}>${product.revenue}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  };

  const renderProductInputForm = () => {
    return (
      <div className="product-form-container">
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name :</label>
            <input
              onChange={(e) => setName(e.target.value)}
              type="name"
              name="name"
              value={name}
            />
          </div>
          <div>
            <label>Category :</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Fashion</option>
              <option>Gadget</option>
              <option>Drinks</option>
              <option>Foods</option>
            </select>
          </div>
          <div>
            <label>Units sold :</label>
            <input
              type="number"
              name="units"
              value={units}
              onChange={(e) => setUnits(e.target.value)}
            />
          </div>
          <div>
            <label>Revenue :</label>
            <input
              type="number"
              name="revenue"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
            />
          </div>
          <button type="submit" className="add-product-btn">
            Add Product
          </button>
        </form>
      </div>
    );
  };

  const renderProductFilterForm = () => {
    return (
      <div>
        <form onSubmit={(e) => e.preventDefault()}>
          <label>Filter by name : </label>
          <input
            name="name"
            type="text"
            value={filterTerm}
            onChange={(e) => setFilterTerm(e.target.value)}
          />
        </form>
      </div>
    );
  };

  const renderBarChart = () => {
    if (filteredProducts.length === 0) {
      return (
        <div style={{ marginTop: "32px", color: "#888", textAlign: "center" }}>
          No data to display in chart.
        </div>
      );
    }

    const data = {
      labels: filteredProducts.map((p) => p.name),
      datasets: [
        {
          label: "Revenue",
          data: filteredProducts.map((p) => Number(p.revenue)),
          backgroundColor: "#d034ffff",
        },
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { enabled: true },
      },
      scales: {
        x: {
          title: { display: true, text: "Product" },
        },
        y: {
          title: { display: true, text: "Revenue" },
          beginAtZero: true,
        },
      },
    };

    return (
      <div style={{ maxWidth: "700px", margin: "40px auto 0 auto", background: "#f6fff6", borderRadius: "8px", padding: "24px" }}>
        <h2 style={{ color: "#1769aa", marginBottom: "18px" }}>Revenue Bar Chart</h2>
        <Bar data={data} options={options} />
      </div>
    );
  };

  return (
    <div>
      <h1>Products Management System</h1>
      <div>{renderProductInputForm()}</div>
      <div>{renderProductFilterForm()}</div>
      <div>{renderProductsList()}</div>
      <div>{renderBarChart()}</div>
    </div>
  );
};

export default ProductSaleScreen;
