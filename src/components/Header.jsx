// import { Link } from "react-router-dom";

// export default function Header() {
//   return (
//     <nav>
//       <h2>🌱 EcoWave</h2>
//       <div>
//         <Link to="/">Home</Link>
//         <Link to="/products">Products</Link>
//         <Link to="/admin">Admin</Link>
//       </div>
//     </nav>
//   );
// }

import { NavLink } from "react-router-dom";

export default function Header() {
  const activeStyle = {
    textDecoration: "none",
    fontWeight: "bold"
  };

  return (
    <nav>
      <h2>🌱 EcoWave</h2>
      <div>
        <NavLink to="/" style={({isActive}) => isActive ? activeStyle : undefined}>
          Home
        </NavLink>
        <NavLink to="/products" style={({isActive}) => isActive ? activeStyle : undefined}>
          Products
        </NavLink>
        <NavLink to="/admin" style={({isActive}) => isActive ? activeStyle : undefined}>
          Admin
        </NavLink>
      </div>
    </nav>
  );
}

