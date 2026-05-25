"use client";
import "./styles.css";
const Paginador = ({next, prev, page, setPage, total}: {next:boolean, prev:boolean, page:number, setPage:(page:number) => void, total:number}) => {

    const getPages = () => {
        const pages: Set<number> = new Set();

        pages.add(1);
        if(page > 2){
          pages.add(2);
        }
        if(page > 3){
          pages.add(3);
        }

        pages.add(page);

        if(page<total-2){
          pages.add(total-2);
        }
        if(page<total-1){
          pages.add(total-1);
        }
        
        pages.add(total);

        const sortedPages: number[] = [...pages]
        .filter(p => p >= 1 && p <= total)
        .sort((a, b) => a - b);

        const result = [];
        for (let i = 0; i < sortedPages.length; i++) {
          if (i > 0 && sortedPages[i] - sortedPages[i - 1] > 1) {
            result.push("...");
          }
          result.push(sortedPages[i]);
        }
        return result;
    };
    
    return (


        <div className="paginacion">
        <button
          onClick={() => setPage(page - 1)}
          disabled={!prev}
        >
          Anterior
        </button>

        {getPages().map((p, index) =>
          p === "..." ? (<p key={index}>...</p>) : (
            <button
              key={index}
              onClick={() => setPage(p as number)}
              className={`${page === p ? "activo" : ""}`}>
              {p}
            </button>
          )
        )}
        <button
          onClick={() => setPage(page + 1)}
          disabled={!next}
        >
          Siguiente
        </button>
      </div>
        
    )
}

export default Paginador;