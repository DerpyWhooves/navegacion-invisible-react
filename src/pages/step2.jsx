import { useLoaderData, useNavigation, useNavigate } from "react-router-dom";

export default function Step2() {
  const data = useLoaderData();
  const nav = useNavigation();
  const navigate = useNavigate();

  // Skeleton UX
  if (nav.state === "loading") {
    return (
      <div className="card">
        <div className="progress">
          <div className="bar" style={{ width: "66%" }} />
        </div>

        <h2>Cargando datos...</h2>
        <p>Preparando el siguiente paso</p>
      </div>
    );
  }

  const prefetch = () => fetch("/step3");

  return (
    <div className="card">
      <div className="progress">
        <div className="bar" style={{ width: "66%" }} />
      </div>

      <h2>Ubicación</h2>

      <select>
        {data.countries.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <button onMouseEnter={prefetch} onClick={() => navigate("/step3")}>
        Siguiente
      </button>
    </div>
  );
}