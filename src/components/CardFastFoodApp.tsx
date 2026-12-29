import { type FastFood } from "../types/types";

interface Props {
  producto: FastFood;
}

const CardFastFoodApp = ({ producto }: Props) => {
  const { name, price, image } = producto;

  return (
    <article className="rounded-2xl shadow-md">
      <header>
        <img src={image} alt={name} className="rounded-t-2xl" />
      </header>
      <section className="flex flex-col justify-between h-25 py-2">
        <p className="md:text-xl text-center">{name}</p>
        <p className="px-2  md:text-2xl font-bold text-end">$ {price}</p>
      </section>
      <footer className="p-5 grid">
        <button className="rounded-2xl bg-amber-600 text-slate-50 py-1 hover:bg-amber-400 transition delay-150 duration-300 ease-in-out ">
          Comprar
        </button>
      </footer>
    </article>
  );
};

export default CardFastFoodApp;
