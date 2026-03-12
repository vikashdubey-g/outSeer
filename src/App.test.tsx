import { screen } from "@testing-library/react";
import App from "./App";
import { renderWithProviders } from "./utils/test-utils";

describe("App", () => {
  it("renders Task Manager header", () => {
    renderWithProviders(<App />);
    expect(screen.getByText("Task Manager")).toBeInTheDocument();
  });
});
