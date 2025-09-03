import React from 'react';
import { IEvento } from '../../../interfaces/IEvento';
import useAtualizarEvento from '../../../state/hooks/useAtualizarEvento';

const EventoCheckbox: React.FC<{ evento: IEvento }> = ({ evento }) => {

const atualizarEvento = useAtualizarEvento();

// Ao clicar, altera o status de completo para true ou false
const alterarStatusEvento = () => {
    // Para não alterar a prop, criamos um eventoAlterado que recebe a prop
    const eventoAlterado = {
      ...evento
    }
    eventoAlterado.completo = !eventoAlterado.completo;
    // e insere o evento alterado na lista de eventos do recoil
    atualizarEvento(eventoAlterado)
  }

  const estilos = [
    'far',
    'fa-2x',
    evento.completo ? 'fa-check-square' : 'fa-square'
  ]

  return (<i className={estilos.join(' ')} onClick={alterarStatusEvento}></i>);
  
}

export default EventoCheckbox;