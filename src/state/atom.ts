import { atom } from "recoil";
import { IEvento } from "../interfaces/IEvento";

// Iniciamos um atom de eventos, e utilizaremos está lista com outras funções do recoil para modifica-la

export const listaDeEventosState = atom<IEvento[]>({
  key: "listaDeEventosState",
  default: [
    {
      descricao: "Estudar React",
      inicio: new Date("2025-12-15T09:00"),
      fim: new Date("2025-12-15T13:00"),
      completo: false,
      id: 1642342747,
    },
    {
      descricao: "Estudar Recoil",
      inicio: new Date("2025-11-16T09:00"),
      fim: new Date("2025-11-16T11:00"),
      completo: false,
      id: 1642342959,
    },
  ],
});
