import { render, screen } from "@testing-library/react";

import { Logo } from "./Logo";

describe("Logo", () => {
  it("рендерится без ошибок", () => {
    render(<Logo />);
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("имеет корректный aria-label", () => {
    render(<Logo />);
    expect(
      screen.getByRole("img", { name: /логотип skillswap/i }),
    ).toBeInTheDocument();
  });

  it("рендерит иконку с name='logo'", () => {
    render(<Logo />);
    expect(screen.getByTestId("icon")).toHaveAttribute("data-name", "logo");
  });

  it("передаёт дефолтный size=40 в Icon", () => {
    render(<Logo />);
    expect(screen.getByTestId("icon")).toHaveAttribute("data-size", "40");
  });

  it("передаёт кастомный числовой size в Icon", () => {
    render(<Logo size={64} />);
    expect(screen.getByTestId("icon")).toHaveAttribute("data-size", "64");
  });

  it("передаёт строковый size в Icon", () => {
    render(<Logo size="l" />);
    expect(screen.getByTestId("icon")).toHaveAttribute("data-size", "l");
  });

  it("передаёт fill в Icon", () => {
    render(<Logo fill="red" />);
    expect(screen.getByTestId("icon")).toHaveAttribute("fill", "red");
  });

  it("при variant='monochrome' ставит fill='currentColor' если fill не передан", () => {
    render(<Logo variant="monochrome" />);
    expect(screen.getByTestId("icon")).toHaveAttribute("fill", "currentColor");
  });

  it("при variant='inverted' ставит fill='currentColor' если fill не передан", () => {
    render(<Logo variant="inverted" />);
    expect(screen.getByTestId("icon")).toHaveAttribute("fill", "currentColor");
  });

  it("явный fill имеет приоритет над variant", () => {
    render(<Logo variant="monochrome" fill="#fff" />);
    expect(screen.getByTestId("icon")).toHaveAttribute("fill", "#fff");
  });

  it("не показывает текст по умолчанию (withText=false)", () => {
    render(<Logo />);
    expect(screen.queryByText("SkillSwap")).not.toBeInTheDocument();
  });

  it("показывает текст 'SkillSwap' при withText=true", () => {
    render(<Logo withText />);
    expect(screen.getByText("SkillSwap")).toBeInTheDocument();
  });

  it("принимает и применяет className", () => {
    render(<Logo className="custom-class" />);
    expect(screen.getByRole("img")).toHaveClass("custom-class");
  });
});
