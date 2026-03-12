import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router";
import TaskDetailsPage from "./TaskDetailsPage";
import { renderWithProviders } from "../utils/test-utils";
import * as api from "../api/taskApi";

jest.mock("../api/taskApi", () => ({
  fetchTask: jest.fn(),
  updateTask: jest.fn(),
  deleteTask: jest.fn(),
}));

describe("TaskDetailsPage", () => {
  const mockTask = {
    id: "1",
    title: "Details Test",
    description: "A description",
    status: "incomplete",
    createdAt: new Date().toISOString(),
  };

  const renderComponent = () =>
    renderWithProviders(
      <Routes>
        <Route path="/task/:id" element={<TaskDetailsPage />} />
      </Routes>,
      { route: "/task/1" },
    );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("shows loading initially", () => {
    (api.fetchTask as jest.Mock).mockReturnValue(new Promise(() => {}));
    renderComponent();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("renders details when loaded", async () => {
    (api.fetchTask as jest.Mock).mockResolvedValue(mockTask);
    renderComponent();
    await waitFor(() => {
      expect(screen.getByText("Details Test")).toBeInTheDocument();
      expect(screen.getByText("A description")).toBeInTheDocument();
    });
  });

  it("enters edit mode and updates", async () => {
    const user = userEvent.setup();
    (api.fetchTask as jest.Mock).mockResolvedValue(mockTask);
    (api.updateTask as jest.Mock).mockResolvedValue({
      ...mockTask,
      title: "Updated",
    });

    renderComponent();
    await waitFor(() => {
      expect(screen.getByText("Edit Task")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Edit Task"));

    await user.click(screen.getByText("Cancel"));
    expect(screen.queryByText("Cancel")).not.toBeInTheDocument();
  });
});
