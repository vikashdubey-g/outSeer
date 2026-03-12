import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskItem from "./TaskItem";
import { renderWithProviders } from "../utils/test-utils";
import * as api from "../api/taskApi";

jest.mock("../api/taskApi", () => ({
  updateTask: jest.fn(),
  deleteTask: jest.fn(),
}));

describe("TaskItem", () => {
  const mockTask = {
    id: "1",
    title: "Test Item",
    description: "",
    status: "incomplete" as const,
    createdAt: new Date().toISOString(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders task title", () => {
    renderWithProviders(<TaskItem task={mockTask} />);
    expect(screen.getByText("Test Item")).toBeInTheDocument();
  });

  it("toggles task status", async () => {
    const user = userEvent.setup();
    (api.updateTask as jest.Mock).mockResolvedValue({
      ...mockTask,
      status: "completed",
    });
    renderWithProviders(<TaskItem task={mockTask} />);

    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);

    await waitFor(() => {
      expect(api.updateTask).toHaveBeenCalledWith("1", { status: "completed" });
    });
  });

  it("deletes task", async () => {
    const user = userEvent.setup();
    window.confirm = jest.fn(() => true);
    (api.deleteTask as jest.Mock).mockResolvedValue(undefined);
    renderWithProviders(<TaskItem task={mockTask} />);

    const deleteBtn = screen.getByRole("button", { name: /delete/i });
    await user.click(deleteBtn);

    expect(window.confirm).toHaveBeenCalled();
    await waitFor(() => {
      expect(api.deleteTask).toHaveBeenCalledWith("1");
    });
  });
});
