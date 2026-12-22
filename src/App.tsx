import { useEffect, useState } from "react";
import { getFastFood } from "./helpers/apiFetch";
import { type FastFood } from "./types/types";
import CardFastFoodApp from "./components/CardFastFoodApp";

const App = () => {
  const [datos, setDatos] = useState<FastFood[]>([]);

  useEffect(() => {
    getFastFood().then((respuesta) => {
      if (respuesta) {
        setDatos(respuesta);
      }
    });
  }, []);

  return (
    <>
      <div className="flex justify-center p-5">
        <h1 className="text-2xl md:text-4xl font-bold">
          Elige tu próxima comida 😋
        </h1>
      </div>
      <div>
        {datos.map((food) => (
          <CardFastFoodApp />
        ))}
      </div>
    </>
  );
};

export default App;
