import { useRecoilValue } from "recoil";

import { eventosFiltradoState } from "../seletores";

// apenas retornamos o estado de eventos filtrados 
const useListaDeEventos = () => {
    return useRecoilValue(eventosFiltradoState);
}

export default useListaDeEventos;