import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import i18n from "../i18n";
import { Portfolio } from "./Portfolio";

describe("Portfolio", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("pt-BR");
  });

  it("renders the project cards", () => {
    render(<Portfolio />);
    expect(screen.getAllByText("Cine Dash")).toHaveLength(1);
    expect(screen.getAllByText("Crowd")).toHaveLength(1);
    expect(screen.getAllByText("1000apps")).toHaveLength(1);
  });

  it("links the smart home card to the article inside the site, in the same tab", () => {
    render(<Portfolio />);
    expect(screen.getByText("Casa inteligente com portal próprio")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "Ler o artigo" });
    expect(link).toHaveAttribute("href", "/articles/smart-home/");
    expect(link).not.toHaveAttribute("target");
  });

  it("says the article is in Portuguese for other languages", async () => {
    await i18n.changeLanguage("en-US");
    render(<Portfolio />);
    expect(screen.getByRole("link", { name: "Read the article (in Portuguese)" })).toBeInTheDocument();
  });
});
