import { Link } from "react-router";

const NotFoundScreen = () => {
  return (
    <div className="flex justify-center p-5 flex-col items-center">
      <h1 className="text-2xl md:text-4xl font-bold">Not found</h1>
      <Link to="/">
        <p>Volver al inicio</p>
      </Link>
    </div>
  );
};

export default NotFoundScreen;
