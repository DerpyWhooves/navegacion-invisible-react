import { useNavigate } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";

export default function Step1() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  // Validación optimizada
  const valid = useMemo(() => name.length > 2, [name]);

  // Navegación optimizada
  const next = useCallback(() => navigate("/step2"), [navigate]);

  // Prefetch predictivo
  const prefetch = () => fetch("/step2");

  return (
    <div className="card">
      <div className="progress">
        <div className="bar" style={{ width: "33%" }} />
      </div>

      <h2>Datos personales</h2>

      <input
        placeholder="Escribe tu nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onFocus={prefetch}
      />

      <button disabled={!valid} onMouseEnter={prefetch} onClick={next}>
        Siguiente
      </button>
    </div>
  );
}