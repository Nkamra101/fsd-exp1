import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, removeProduct } from "../redux/productsSlice";

function Dashboard() {
  const { userName, role, logout } = useContext(AuthContext);
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Welcome, {userName}</h1>
      <p>Role: {role}</p>

      {role === "admin" && (
        <button onClick={() =>
          dispatch(addProduct({ id: Date.now(), name: "New Product" }))
        }>
          Add Product
        </button>
      )}

      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name}
            {role === "admin" && (
              <button onClick={() => dispatch(removeProduct(p.id))}>
                Remove
              </button>
            )}
          </li>
        ))}
      </ul>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
