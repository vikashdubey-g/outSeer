import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  Box,
  Button,
  CircularProgress,
  Typography,
  Paper,
  TextField,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTask, useUpdateTask, useDeleteTask } from "../hooks/useTasks";

export default function TaskDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: task, isLoading, isError, error } = useTask(id as string);
  const { mutate: updateTask, isPending: isUpdating } = useUpdateTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    if (task) {
      setEditTitle(task.title);
      setEditDescription(task.description || "");
    }
  }, [task]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !task) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography color="error" gutterBottom>
          Error loading task:{" "}
          {error ? (error as Error).message : "Task not found"}
        </Typography>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/")}>
          Back to List
        </Button>
      </Box>
    );
  }

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setIsEditing(false);
  };

  const handleSaveEdit = () => {
    if (!editTitle.trim()) return;
    updateTask(
      {
        id: task.id,
        updates: {
          title: editTitle.trim(),
          description: editDescription.trim(),
        },
      },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(task.id, {
        onSuccess: () => navigate("/"),
      });
    }
  };

  const handleToggleStatus = () => {
    updateTask({
      id: task.id,
      updates: {
        status: task.status === "completed" ? "incomplete" : "completed",
      },
    });
  };

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/")}
        sx={{ mb: 2 }}
      >
        Back to List
      </Button>
      <Paper sx={{ p: 4, opacity: isDeleting ? 0.5 : 1 }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          mb={2}
        >
          {isEditing ? (
            <TextField
              fullWidth
              variant="outlined"
              label="Title"
              value={editTitle}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEditTitle(e.target.value)
              }
              disabled={isUpdating || isDeleting}
              autoFocus
              sx={{ mr: 2 }}
              inputProps={{ "data-testid": "edit-title-input" }}
            />
          ) : (
            <Typography
              variant="h4"
              component="h2"
              sx={{
                textDecoration:
                  task.status === "completed" ? "line-through" : "none",
              }}
            >
              {task.title}
            </Typography>
          )}

          <IconButton
            color="error"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            <DeleteIcon />
          </IconButton>
        </Box>

        {isEditing ? (
          <TextField
            fullWidth
            variant="outlined"
            label="Description"
            multiline
            rows={4}
            value={editDescription}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEditDescription(e.target.value)
            }
            disabled={isUpdating || isDeleting}
            sx={{ mb: 3 }}
            inputProps={{ "data-testid": "edit-desc-input" }}
          />
        ) : (
          <Typography
            variant="body1"
            color="textSecondary"
            paragraph
            minHeight="80px"
          >
            {task.description || "No description provided."}
          </Typography>
        )}

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mt={4}
          flexWrap="wrap"
          gap={2}
        >
          <Box display="flex" gap={2}>
            <Typography variant="body2" color="textSecondary">
              Status: <strong>{task.status}</strong>
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Created: {new Date(task.createdAt).toLocaleString()}
            </Typography>
          </Box>

          <Box display="flex" gap={1}>
            {isEditing ? (
              <>
                <Button
                  onClick={handleCancelEdit}
                  disabled={isUpdating || isDeleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  onClick={handleSaveEdit}
                  disabled={isUpdating || isDeleting || !editTitle.trim()}
                >
                  {isUpdating ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Save"
                  )}
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outlined"
                  onClick={handleToggleStatus}
                  disabled={isUpdating || isDeleting}
                >
                  Mark as{" "}
                  {task.status === "completed" ? "Incomplete" : "Completed"}
                </Button>
                <Button
                  variant="contained"
                  onClick={handleEditClick}
                  disabled={isUpdating || isDeleting}
                >
                  Edit Task
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
