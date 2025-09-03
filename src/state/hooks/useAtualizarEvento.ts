import { useSetRecoilState } from "recoil"
import { listaDeEventosState } from "../atom"
import { IEvento } from "../../interfaces/IEvento";

// função para atualizar o estado de evento. É utilizado toda vez que alguma função modifica um estado dentro de evento
const useAtualizarEvento = () => {
    // pega o set de lista de eventos
    const setListaDeEventos = useSetRecoilState<IEvento[]>(listaDeEventosState);

    return (evento: IEvento) => {
        // busca o indice de evento e insere na lista novamente
        setListaDeEventos(listaAntiga => {
            const indice = listaAntiga.findIndex(evt => evt.id === evento.id);
            return [...listaAntiga.slice(0, indice), evento, ...listaAntiga.slice(indice + 1)]
        })
    }
}

export default useAtualizarEvento