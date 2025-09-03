import { useSetRecoilState } from "recoil";
import { listaDeEventosState } from "../atom";
import { IEvento } from "../../interfaces/IEvento";

// retornamos uma lista sem o evento com id selecionado para exclusão
const useDeletarEvento = () => {
    const setListaDeEventos = useSetRecoilState(listaDeEventosState);
   return (evento: IEvento) => setListaDeEventos(listaAntiga => listaAntiga.filter(evt => evt.id !== evento.id))
}

export default useDeletarEvento;