import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("shows the student list and opens a student detail page", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: /view student list/i }));
  expect(screen.getByRole("heading", { name: /student list/i })).toBeInTheDocument();
  expect(screen.getByText("HE170001")).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("button", { name: /details/i })[0]);
  expect(screen.getByText("Nguyen Van An")).toBeInTheDocument();
  expect(screen.getByText("3.65")).toBeInTheDocument();
});
