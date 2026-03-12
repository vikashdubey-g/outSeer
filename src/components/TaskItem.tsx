import {
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router";
import type { Task } from "../types/task";
import { useUpdateTask, useDeleteTask } from "../hooks/useTasks";

export default function TaskItem({ task }: { task: Task }) {
  const navigate = useNavigate();
  const { mutate: updateTask, isPending: isUpdating } = useUpdateTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateTask({
      id: task.id,
      updates: {
        status: task.status === "completed" ? "incomplete" : "completed",
      },
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(task.id);
    }
  };

  return (
    <ListItem
      onClick={() => navigate(`/task/${task.id}`)}
      sx={{
        mb: 1,
        bgcolor: "background.paper",
        borderRadius: 1,
        boxShadow: 1,
        opacity: isDeleting ? 0.5 : 1,
        cursor: "pointer",
        "&:hover": {
          bgcolor: "action.hover",
        },
      }}
      secondaryAction={
        <IconButton
          edge="end"
          aria-label="delete"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          <DeleteIcon color="error" />
        </IconButton>
      }
    >
      <Checkbox
        edge="start"
        checked={task.status === "completed"}
        onClick={handleToggle}
        disabled={isUpdating || isDeleting}
      />
      <ListItemText
        primary={
          <Typography
            variant="subtitle1"
            sx={{
              textDecoration:
                task.status === "completed" ? "line-through" : "none",
            }}
          >
            {task.title}
          </Typography>
        }
        secondary={new Date(task.createdAt).toLocaleDateString()}
      />
    </ListItem>
  );
}
