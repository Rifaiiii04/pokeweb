import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    axios
      .get("https://pokeapi.co/api/v2/pokemon?limit=6&offset=0")
      .then(async (res) => {
        const results = res.data.results;

        const detailed = await Promise.all(
          results.map(async (p) => {
            const detail = await axios.get(p.url);
            return detail.data;
          })
        );

        setPokemons(detailed);
      })

      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="bg-gray-100 w-screen md:h-screen flex items-center justify-center lg:flex-row flex-col py-5">
      <div className="flex items-center justify-center md:w-full w-52  text-4xl flex-col">
        <h1 className="text-center text-2xl font-bold">Belajar RestFul API</h1>
        <p className="text-center mt-3 text-sm font-light">
          Belajar fetching data menggunakan Library axios dari ReactJS
        </p>
        <p className="text-center text-sm font-light">
          Menampilkan <span className="font-semibold">6 Pokemon</span>
        </p>
        <p className="text-center text-sm font-light mt-5">
          Dokumentasi: <a className="underline font-semibold text-red-400" href="https://pokeapi.co/"> PokeApi</a>
        </p>
      </div>

      <div className="mt-5 flex items-center justify-center">
        {pokemons.length > 0 ? (
          <ul className="w-full h-full flex flex-wrap items-center justify-center gap-5">
            {pokemons.map((p) => (
              <li
                className="w-36 bg-gradient-to-br from-red-500/50 to-blue-500/50 shadow-xl shadow-black/40 border rounded-lg flex flex-col items-center justify-center h-52 group hover:scale-110 transition-all duration-300 "
                key={p.id}
              >
                <h3>{p.name}</h3>
                <img
                  className="group-hover:scale-150 group-hover:drop-shadow-xl group-hover:drop-shadow-black/50 transition-all duration-300"
                  src={p.sprites.front_default}
                  alt={p.name}
                />
                <p>Height : {p.height}</p>
                <p>Weight : {p.weight}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}

export default App;
