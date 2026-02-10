import { gql } from '@apollo/client';

export const GET_NOTAS = gql`
  query GetNotas {
    notas {
      id
      titulo
      contenido
      diasRestantes
      estado
    }
  }
`;

export const CREAR_NOTA = gql`
  mutation CrearNota($titulo: String!, $contenido: String!, $fechaVencimiento: DateTime!) {
    crearNota(
      titulo: $titulo, 
      contenido: $contenido, 
      fechaVencimiento: $fechaVencimiento
    ) {
      id
      titulo
    }
  }
`;  

export const ELIMINAR_NOTA = gql`
  mutation EliminarNota($id: Int!) {
    eliminarNota(id: $id)
  }
`;

export const ACTUALIZAR_NOTA = gql`
  mutation ActualizarNota($id: Int!, $titulo: String!, $contenido: String!) {
    actualizarNota(id: $id, titulo: $titulo, contenido: $contenido) {
      id
      titulo
      estado
    }
  }
`;