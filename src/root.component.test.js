import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Root from "./root.component";

describe("Root component", () => {
  it("should render the search input", () => {
    window.history.pushState({}, "", "/app2");

    render(<Root name="Testapp" />);

    expect(
      screen.getByPlaceholderText("Search products...")
    ).toBeInTheDocument();
  });
});
