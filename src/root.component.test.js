import { render, screen } from "@testing-library/react";
import Root from "./root.component";

describe("Root component", () => {
  it("should render the search input", () => {
    render(<Root name="Testapp" />);

    expect(
      screen.getByPlaceholderText("Search products...")
    ).toBeInTheDocument();
  });
});
