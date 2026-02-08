import useFetch from "./useFetch.js";
import "./index.css";

function App() {
  const { data, loading, error } = useFetch("https://api.escuelajs.co/api/v1/products");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Photos</h1>
      <div className="grid">
        {data.map((item) => (
          <div key={item.id} className="card">
            <img src={item.images[0]} alt={item.title} className="product-img" />
            <div className="card-content">
              <h3>{item.title}</h3>
              <p className="price">${item.price}</p>
              <p className="desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;