
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container">
      <h1>Sustainable Living Starts Here</h1>
      <p>
        Discover eco-friendly products designed to reduce waste
        and protect the planet.
      </p>
      <Link to="/products">
        <button>View Products</button>
      </Link>
    </div>
  );
}
