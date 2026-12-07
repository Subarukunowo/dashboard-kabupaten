import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "@/src/components/Navbar";
import { PopReveal } from "@/src/components/PopReveal";

describe("Navbar animation, dropdowns, and navigation", () => {
  it("shows underline left-to-right on pointer down and opens dropdowns", () => {
    const { container } = render(<Navbar />);
    const link = screen.getByRole("link", { name: "Layanan Publik" });
    const line = link.querySelector(".nav-ink-line");
    expect(line).toHaveAttribute("data-pressed", "false");

    fireEvent.pointerDown(link);
    expect(line).toHaveAttribute("data-pressed", "true");

    fireEvent.pointerUp(link);
    expect(line).toHaveAttribute("data-pressed", "false");

    const dropdownBtn = screen.getByRole("button", { name: /Profil Daerah/i });
    fireEvent.click(dropdownBtn);
    expect(screen.getByText("Sejarah Singkat")).toBeInTheDocument();

    fireEvent.keyDown(dropdownBtn, { key: "Escape" });
    expect(screen.queryByText("Sejarah Singkat")).not.toBeInTheDocument();
    expect(container.querySelector("header")).toBeInTheDocument();
  });

  it("toggles mobile navigation drawer", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Buka menu navigasi" });
    fireEvent.click(toggle);
    expect(screen.getByLabelText("Navigasi seluler")).toBeInTheDocument();

    const closeBtn = screen.getByRole("button", { name: "Tutup menu navigasi" });
    fireEvent.click(closeBtn);
    expect(screen.queryByLabelText("Navigasi seluler")).not.toBeInTheDocument();
  });
});

describe("PopReveal intersection behavior", () => {
  it("switches data-visible on intersection enter and exit", () => {
    let savedCallback: IntersectionObserverCallback | null = null;
    const observeMock = vi.fn();
    const disconnectMock = vi.fn();

    class TestObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly thresholds = [0];
      constructor(cb: IntersectionObserverCallback) {
        savedCallback = cb;
      }
      observe = observeMock;
      unobserve = vi.fn();
      disconnect = disconnectMock;
      takeRecords = () => [];
    }

    vi.stubGlobal("IntersectionObserver", TestObserver);

    const { container, unmount } = render(
      <PopReveal delayMs={40}>
        <p>Konten Pop</p>
      </PopReveal>
    );

    const wrapper = container.firstElementChild as HTMLElement;
    expect(observeMock).toHaveBeenCalledTimes(1);

    act(() => {
      savedCallback?.(
        [
          {
            isIntersecting: false,
            target: wrapper,
          } as unknown as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver
      );
    });
    expect(wrapper).toHaveAttribute("data-visible", "false");

    act(() => {
      savedCallback?.(
        [
          {
            isIntersecting: true,
            target: wrapper,
          } as unknown as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver
      );
    });
    expect(wrapper).toHaveAttribute("data-visible", "true");

    unmount();
    expect(disconnectMock).toHaveBeenCalledTimes(1);
    vi.unstubAllGlobals();
  });
});
