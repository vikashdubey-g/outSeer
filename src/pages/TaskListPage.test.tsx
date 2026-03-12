import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskListPage from "./TaskListPage";
import { renderWithProviders } from "../utils/test-utils";
import * as api from "../api/taskApi";

jest.mock("../api/taskApi", () => ({
  fetchTasks: jest.fn(),
}));

describe("TaskListPage", () => {
  it("shows loading initially", () => {
    // we need to return a never-resolving promise to simulate loading
    (api.fetchTasks as jest.Mock).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<TaskListPage />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("renders tasks when loaded", async () => {
    (api.fetchTasks as jest.Mock).mockResolvedValue([
      {
        id: "1",
        title: "Task 1",
        status: "incomplete",
        createdAt: new Date().toISOString(),
      },
    ]);
    renderWithProviders(<TaskListPage />);

    await waitFor(() => {
      expect(screen.getByText("Task 1")).toBeInTheDocument();
    });
  });

  it("toggles form visibility", async () => {
    const user = userEvent.setup();
    (api.fetchTasks as jest.Mock).mockResolvedValue([]);
    renderWithProviders(<TaskListPage />);

    await waitFor(() => {
      expect(screen.getByText("Add Task")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Add Task"));
    expect(screen.getByText("Save Task")).toBeInTheDocument();

    await user.click(screen.getByText("Cancel"));
    expect(screen.queryByText("Save Task")).not.toBeInTheDocument();
  });
});
