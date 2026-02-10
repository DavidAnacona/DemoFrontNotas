import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Chip,
  CircularProgress,
  Alert,
  Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';

import { GET_NOTAS, ELIMINAR_NOTA, CREAR_NOTA, ACTUALIZAR_NOTA } from './graphql/operations';
import { FormularioNota } from './components/FormularioNota';

/* =======================
   Tipos
======================= */

type Nota = {
  id: number;
  titulo: string;
  contenido: string;
  estado: string;
  diasRestantes: number;
};

type GetNotasData = {
  notas: Nota[];
};

type CrearNotaVariables = {
  titulo: string;
  contenido: string;
  fechaVencimiento: string;
};

type ActualizarNotaVariables = {
  id: number;
  titulo: string;
  contenido: string;
};

type EliminarNotaVariables = {
  id: number;
};

/* =======================
   Componente Principal
======================= */

function App() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    id: null as number | null,
    titulo: '',
    contenido: '',
    fechaVencimiento: ''
  });
  const [errorServidor, setErrorServidor] = useState<string | null>(null);

  // Query para obtener notas desde SQL Server
  const { loading, error, data, refetch } = useQuery<GetNotasData>(GET_NOTAS);

  // Mutation: Eliminar
  const [eliminarNota] = useMutation<unknown, EliminarNotaVariables>(ELIMINAR_NOTA, {
    onCompleted: () => refetch()
  });

  // Mutation: Crear
  const [crearNota] = useMutation<unknown, CrearNotaVariables>(CREAR_NOTA, {
    onCompleted: () => cerrarModal(),
    onError: (err) => manejarError(err)
  });

  // Mutation: Editar
  const [actualizarNota] = useMutation<unknown, ActualizarNotaVariables>(ACTUALIZAR_NOTA, {
    onCompleted: () => cerrarModal(),
    onError: (err) => manejarError(err)
  });

  const manejarError = (err: any) => {
    const code = err?.graphQLErrors?.[0]?.extensions?.code;
    setErrorServidor(
      code === 'NT_002' 
        ? 'La fecha no puede ser anterior a hoy.' 
        : err.message
    );
  };

  const cerrarModal = () => {
    setOpen(false);
    setForm({ id: null, titulo: '', contenido: '', fechaVencimiento: '' });
    setErrorServidor(null);
    refetch();
  };

  const handleEditarClick = (nota: Nota) => {
    setForm({
      id: nota.id,
      titulo: nota.titulo,
      contenido: nota.contenido,
      fechaVencimiento: '' 
    });
    setOpen(true);
  };

  const handleGuardar = async (formData: any) => {
    if (formData.id) {
      // Flujo de Edición (PUT)
      await actualizarNota({
        variables: {
          id: formData.id,
          titulo: formData.titulo,
          contenido: formData.contenido
        }
      });
    } else {
      // Flujo de Creación (POST)
      const fechaISO = `${formData.fechaVencimiento}T00:00:00Z`;
      await crearNota({
        variables: {
          titulo: formData.titulo,
          contenido: formData.contenido,
          fechaVencimiento: fechaISO
        }
      });
    }
  };

  const handleEliminar = async (id: number) => {
    if (window.confirm('¿Estás seguro de eliminar esta nota de SQL Server?')) {
      await eliminarNota({ variables: { id } });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Gestión de Notas AR
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
        >
          Nueva Nota
        </Button>
      </Box>

      {loading && <CircularProgress sx={{ display: 'block', mx: 'auto', my: 4 }} />}
      {error && <Alert severity="error" sx={{ mb: 2 }}>Error: {error.message}</Alert>}

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ bgcolor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>ID</strong></TableCell>
              <TableCell><strong>Título</strong></TableCell>
              <TableCell><strong>Contenido</strong></TableCell>
              <TableCell><strong>Estado</strong></TableCell>
              <TableCell align="center"><strong>Días Restantes</strong></TableCell>
              <TableCell align="center"><strong>Acciones</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.notas.map((nota) => (
              <TableRow key={nota.id} hover>
                <TableCell>{nota.id}</TableCell>
                <TableCell sx={{ fontWeight: 'medium' }}>{nota.titulo}</TableCell>
                <TableCell>{nota.contenido}</TableCell>
                <TableCell>
                  <Chip
                    label={nota.estado}
                    color={nota.estado === 'Activa' ? 'success' : 'error'}
                    size="small"
                  />
                </TableCell>
                <TableCell align="center">{nota.diasRestantes}</TableCell>
                <TableCell align="center">
                  <Box display="flex" justifyContent="center" gap={1}>
                    <Tooltip title="Editar">
                      <IconButton color="primary" onClick={() => handleEditarClick(nota)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Eliminar">
                      <IconButton color="error" onClick={() => handleEliminar(nota.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <FormularioNota
        open={open}
        onClose={cerrarModal}
        onSave={handleGuardar}
        form={form}
        setForm={setForm}
        errorServidor={errorServidor}
      />
    </Container>
  );
}

export default App;