import { Routes, Route } from "react-router";
import { Container, Typography, Box } from "@mui/material";
import TaskListPage from "./pages/TaskListPage";
import TaskDetailsPage from "./pages/TaskDetailsPage";

function App() {
  return (
    <Container maxWidth={false} sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
      <Box sx={{ my: 4, width: "100%" }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Task Manager
        </Typography>
        <Routes>
          <Route path="/" element={<TaskListPage />} />
          <Route path="/task/:id" element={<TaskDetailsPage />} />
        </Routes>
      </Box>
    </Container>
  );
}

export default App;
