import { useEffect } from "react";
import { getFastFood } from "./helpers/apiFetch";

const App = () => {
  useEffect(() => {
    getFastFood().then((respuesta) => console.log(respuesta));
  }, []);

  return <div>App</div>;
};

export default App;
