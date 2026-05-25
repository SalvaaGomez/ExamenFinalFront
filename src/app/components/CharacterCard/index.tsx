import { Character } from "@/app/types/rickymorty";
import "./styles.css";
const CharacterCard = ({character}: {character:Character}) => {
    return (
        <div className="ContainerCharacterCard">
            <img src={character.image} />
            <div className="InfoContainer">
                <h1>{character.name}</h1>
                <div>Genero: {character.gender}</div>
                <div>Estado: {character.status}</div>
            </div>
        </div>
    )
}

export default CharacterCard;