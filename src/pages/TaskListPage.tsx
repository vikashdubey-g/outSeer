import { useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Typography,
  List,
  Paper,
  Tabs,
  Tab,
} from "@mui/material";
import { useTasks } from "../hooks/useTasks";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/TaskForm";

export default function TaskListPage() {
  const { data: tasks, isLoading, isError, error } = useTasks();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "completed" | "incomplete">(
    "all",
  );

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Typography color="error" align="center">
        Error loading tasks: {(error as Error).message}
      </Typography>
    );
  }

  const filteredTasks = tasks?.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Tabs
          value={filter}
          onChange={(
            _: React.SyntheticEvent,
            newValue: "all" | "completed" | "incomplete",
          ) => setFilter(newValue)}
        >
          <Tab label="All" value="all" />
          <Tab label="Incomplete" value="incomplete" />
          <Tab label="Completed" value="completed" />
        </Tabs>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setIsFormOpen(true)}
        >
          Add Task
        </Button>
      </Box>

      {isFormOpen && (
        <Paper sx={{ p: 2, mb: 3 }}>
          <TaskForm onClose={() => setIsFormOpen(false)} />
        </Paper>
      )}

      {filteredTasks?.length === 0 ? (
        <Typography align="center" color="textSecondary" mt={4}>
          No tasks found.
        </Typography>
      ) : (
        <List sx={{ width: "100%", bgcolor: "background.paper" }}>
          {filteredTasks?.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </List>
      )}
    </Box>
  );
}
