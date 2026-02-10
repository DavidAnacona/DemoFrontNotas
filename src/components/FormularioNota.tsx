import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button, Alert } from '@mui/material';

interface FormProps {
  open: boolean;
  onClose: () => void;
  onSave: (form: any) => void;
  form: any;
  setForm: (form: any) => void;
  errorServidor: string | null;
}

export const FormularioNota = ({ open, onClose, onSave, form, setForm, errorServidor }: FormProps) => {
  const esEdicion = !!form.id;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {esEdicion ? `Editando Nota #${form.id}` : 'Nueva Nota para SQL Server'}
      </DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
        {errorServidor && <Alert severity="warning">{errorServidor}</Alert>}
        <TextField 
          label="Título" 
          fullWidth 
          value={form.titulo}
          onChange={(e) => setForm({...form, titulo: e.target.value})}
        />
        <TextField 
          label="Contenido" 
          multiline rows={3} 
          fullWidth 
          value={form.contenido}
          onChange={(e) => setForm({...form, contenido: e.target.value})}
        />
        {/* Solo mostramos fecha si es una nota nueva */}
        {!esEdicion && (
          <TextField 
            label="Fecha de Vencimiento" 
            type="date" 
            InputLabelProps={{ shrink: true }} 
            fullWidth 
            value={form.fechaVencimiento}
            onChange={(e) => setForm({...form, fechaVencimiento: e.target.value})}
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={() => onSave(form)}>
          {esEdicion ? 'Actualizar' : 'Guardar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};