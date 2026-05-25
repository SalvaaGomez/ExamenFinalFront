'use client';

import { getCharacterById } from "@/app/lib/api/api";
import { Character as CharacterT } from "@/app/types/rickymorty";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "./page.css";
    
type LoadState = "idle" | "loading" | "success" | "error";

const Character = () => {
  const params = useParams();
  const router = useRouter();
  const name = params?.id;

  const [state, setState] = useState<LoadState>("idle");
  const [character, setCharacter] = useState<CharacterT | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (name === undefined || name === null) {
      setState("error");
      setError("Nombre del character inválido.");
      return;
    }

    setCharacter(null);
    setError(null);
    setState("loading");

    getCharacterById(name.toString())
      .then((res) => {
        if(!res?.data) {
          setError("No se encontraron personajes con ese nombre.");
          setCharacter(null);
          return;
        }
        setCharacter(res.data);
        setState("success");
      })
      .catch((e: any) => {
        setState("error");
        setError(e?.message ? `No se pudo cargar el character: ${e.message}` : "No se pudo cargar el character.");
      });
  }, [name]);
    const ingredientes: string[] = [];

  if (character){
    for (let i=1; i<=15; i++) {
      const idIngrediente:string = `strIngredient${i}`;
      const ingrediente:string = character[idIngrediente as keyof CharacterT] as string;
      if(ingrediente) {
        ingredientes.push(ingrediente);
      }
    }
  }
  
  return (
  <div className="characterPage">
    <button className="backButton" onClick={()=> router.back()}>Atrás</button>
    {state === "loading" && <h2>Cargando character...</h2>}
    {state === "error" && <h2>{error}</h2>}

    {state === "success" && character && (
      <div className="characterCard">
        <div className="fotoContainer">

          <img src={character.image} className="foto" />
        </div>

        <div className="textContainer">
          <h1>{character.name}</h1>
          <h3>Id: {character.id}</h3>

          <div className="caracteristicas">
            <p><strong>Genero:</strong> {character.gender}</p>
            <p><strong>Estado:</strong> {character.status}</p>
            <p><strong>Especie:</strong> {character.species}</p>
            <p><strong>Origen:</strong> {character.origin.name}</p>
            <p><strong>Localización:</strong> {character.location.name}</p>
        
        </div>

      </div>
      </div>
      )}
  </div>
  );
};

export default Character;