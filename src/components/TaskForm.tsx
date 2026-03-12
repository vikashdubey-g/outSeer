import { useState } from "react";
import { Box, TextField, Button, CircularProgress } from "@mui/material";
import { useCreateTask } from "../hooks/useTasks";

export default function TaskForm({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const { mutate: createTask, isPending } = useCreateTask();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    createTask(
      { title: title.trim(), description: description.trim() },
      {
        onSuccess: () => {
          setTitle("");
          setDescription("");
          onClose();
        },
      },
    );
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
    >
      <TextField
        label="Task Title"
        variant="outlined"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setTitle(e.target.value);
          if (error) setError("");
        }}
        error={!!error}
        helperText={error}
        fullWidth
        autoFocus
        disabled={isPending}
        inputProps={{ "data-testid": "task-title-input" }}
      />
      <TextField
        label="Description (Optional)"
        variant="outlined"
        value={description}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setDescription(e.target.value)
        }
        fullWidth
        multiline
        rows={3}
        disabled={isPending}
        inputProps={{ "data-testid": "task-desc-input" }}
      />
      <Box display="flex" justifyContent="flex-end" gap={1}>
        <Button onClick={onClose} disabled={isPending}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={isPending}>
          {isPending ? <CircularProgress size={24} /> : "Save Task"}
        </Button>
      </Box>
    </Box>
  );
}
