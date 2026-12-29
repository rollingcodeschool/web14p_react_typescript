import { useEffect, useState } from "react";
import { getFastFood } from "../helpers/apiFetch";
import { type FastFood } from "../types/types";
import CardFastFoodApp from "../components/CardFastFoodApp";

const HomeScreen = () => {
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
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 px-3">
          {datos.map((food) => (
            <CardFastFoodApp key={food.id} producto={food} />
          ))}
        </div>
      </div>
    </>
  );
};

export default HomeScreen;
