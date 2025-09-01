import React from 'react';
import { IEvento } from '../../../interfaces/IEvento';
import { useSetRecoilState } from 'recoil';
import { listaDeEventosState } from '../../../state/atom';

const EventoCheckbox: React.FC<{ evento: IEvento }> = ({ evento }) => {
  
const setListaDeEventos = useSetRecoilState(listaDeEventosState);

// Ao clicar, altera o status de completo para true ou false
const alterarStatusEvento = () => {
    // Para não alterar a prop, criamos um eventoAlterado que recebe a prop
    const eventoAlterado = {
      ...evento
    }

    eventoAlterado.completo = !eventoAlterado.completo;

    // e insere o evento alterado na lista de eventos do recoil
    setListaDeEventos((listaDeEventos: IEvento[]) => {
      const indice = listaDeEventos.findIndex((evt: IEvento) => evt.id === evento.id)
      return [...listaDeEventos.slice(0, indice), eventoAlterado, ...listaDeEventos.slice(indice + 1)]
    })
  }

  const estilos = [
    'far',
    'fa-2x',
    evento.completo ? 'fa-check-square' : 'fa-square'
  ]

  return (<i className={estilos.join(' ')} onClick={alterarStatusEvento}></i>)
}

export default EventoCheckbox;