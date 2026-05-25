'use client';

import { useEffect, useState } from "react";
import { Info, Character } from "./types/rickymorty";
import { getCharactersByPage } from "./lib/api/api";
import CharacterCard from "./components/CharacterCard";
import Paginador from "./components/Paginador";
import "./page.css"
import Link from "next/link";
import Filtro from "./components/Filtro";

const Home = () =>{
    type Estado = "Alive" | "Dead" | "unknown";
    type genero = "Female" | "Male" | "Genderless" | "unknown";

    const [info, setInfo] = useState<Info|null>(null);
    const [results, setResults] = useState<Character[]|null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string>("");
    const [page, setPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [inputText, setInputText] = useState<string>("");
    const [state, setState] = useState<Estado>("Alive");
    const [gender, setGender] = useState<genero>("Male");
    const [search, setSearch] = useState<string>("");

    useEffect(() => {
        setLoading(true);
        setError("");
        try{

            getCharactersByPage(search, state, gender, String(page)).then((e) => {
                if(!e?.data.results) {
                  setError("Error");
                  setResults([]);
                  return;
                }
                const results: Character[] = e.data.results;
                const info: Info = e.data.info;
                setResults(results);
                setInfo(info);
                setTotalPages(info.pages);
            });
        }catch(e){
            setError(String (e));
        }finally{
            setLoading(false);
        }
    },[page, search, state, gender]);

    return (
      <div className="home">
       <div className="searchContainer">
            <input
                type="text"
                placeholder="Buscar personaje"
                value={inputText}
                onChange={(e) => {setInputText(e.target.value)}}
            />
            <button className="searchButton" onClick={(e) => {setSearch(inputText); setPage(1)}}>Search</button>


          <p>Estado</p>
          <Filtro 
              opciones={["Alive", "Dead", "unknown"]} 
              filter={state} 
              setFilter={(filter) => setState(filter as Estado)} 
          />
          <p>Género</p>
          <Filtro 
              opciones={["Female", "Male", "Genderless","unknown"]} 
              filter={gender} 
              setFilter={(filter) => setGender(filter as genero)} 
          />
        </div>
        <div className ="ContainerCharacters">
            {loading ? (
                <h1>Cargando...</h1>
            ) : (
              error ? (
                <h1>Error: {error}</h1>
              ) : ( 
                results && results.length > 0 ? (
                  results.map((character) => (
                    <Link key={character.id} href={`/character/${character.id}`}>
                      <CharacterCard character={character} />
                    </Link>
                  ))
                ) : (
                  <h1>No se encontraron personajes.</h1>
                )
              )
            )}
            <Paginador 
                next={!!info?.next} 
                prev={!!info?.prev} 
                page={page} 
                setPage={(page) => {setPage(page)}}
                total={totalPages}
            />
        </div>
        </div>
    )
}
export default Home;