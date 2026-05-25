import "./styles.css"
const Filtro = ({opciones, filter, setFilter}: {opciones:string[], filter:string, setFilter:(filter:string) => void}) => {

    return (
        <div className="filtros">
           <button onClick={() => setFilter(
                opciones[opciones.indexOf(filter) + 1] || opciones[0]
           )}>{filter}</button>
        </div>
    )
};

export default Filtro;