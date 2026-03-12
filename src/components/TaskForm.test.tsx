import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskForm from "./TaskForm";
import { renderWithProviders } from "../utils/test-utils";
import * as api from "../api/taskApi";

jest.mock("../api/taskApi", () => ({
  createTask: jest.fn(),
}));

describe("TaskForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders input fields", () => {
    renderWithProviders(<TaskForm onClose={jest.fn()} />);
    expect(screen.getByTestId("task-title-input")).toBeInTheDocument();
    expect(screen.getByTestId("task-desc-input")).toBeInTheDocument();
  });

  it("shows error if title is empty on save", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TaskForm onClose={jest.fn()} />);
    await user.click(screen.getByText("Save Task"));
    expect(screen.getByText("Title is required")).toBeInTheDocument();
  });

  it("calls createTask on successful submit and closes form", async () => {
    const user = userEvent.setup();
    const handleClose = jest.fn();
    (api.createTask as jest.Mock).mockResolvedValueOnce({
      id: "123",
      title: "New task",
      description: "Desc",
      status: "incomplete",
      createdAt: new Date().toISOString(),
    });

    renderWithProviders(<TaskForm onClose={handleClose} />);
    await user.type(screen.getByTestId("task-title-input"), "New task");
    await user.type(screen.getByTestId("task-desc-input"), "Desc");

    await user.click(screen.getByText("Save Task"));

    await waitFor(() => {
      expect(api.createTask).toHaveBeenCalledWith({
        title: "New task",
        description: "Desc",
      });
      expect(handleClose).toHaveBeenCalled();
    });
  });
});
