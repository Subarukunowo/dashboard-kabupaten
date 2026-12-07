import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import NotFoundPage from "@/app/not-found";
import RouteErrorPage from "@/app/error";
import GlobalErrorPage from "@/app/global-error";

vi.mock("@/app/components/GreenMap3D", () => ({
  default: () => <div data-testid="mock-green-map-3d">Peta 3D Bengkalis</div>,
}));

describe("HomePage government portal", () => {
  it("renders hero quick search, billboard, berita, layanan, OPD, peta wilayah, and kecamatan", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", {
        name: /Selamat Datang di Portal Resmi Pemerintah Kabupaten Bengkalis/i,
      })
    ).toBeInTheDocument();

    // Test Hero Quick Search
    const heroSearch = screen.getByLabelText("Cari layanan atau kecamatan");
    fireEvent.change(heroSearch, { target: { value: "EPINTER" } });
    expect(screen.getByText("Layanan: EPINTER")).toBeInTheDocument();
    fireEvent.change(heroSearch, { target: { value: "" } });

    // Test Billboard slide switching
    expect(
      screen.getByText("Survei Kepuasan Masyarakat (SKM) Online")
    ).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Banner berikutnya"));
    expect(
      screen.getByText("Informasi Layanan dan Agenda Pemerintahan")
    ).toBeInTheDocument();

    // Test Layanan tabs & official URLs
    fireEvent.click(screen.getByRole("tab", { name: "Layanan Pemerintah" }));
    expect(screen.getByText("SIPD-RI")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Informasi Publik" }));
    expect(screen.getByText("Panggilan Darurat 112")).toBeInTheDocument();

    // Test OPD filter
    fireEvent.click(screen.getByRole("button", { name: "RSUD" }));
    expect(screen.getByText("RSUD Bengkalis")).toBeInTheDocument();

    // Test Peta Wilayah & 11 kecamatan table
    expect(
      screen.getByRole("heading", { name: "Peta Wilayah" })
    ).toBeInTheDocument();
    expect(screen.getByText("Bathin Solapan")).toBeInTheDocument();

    const searchInput = screen.getByLabelText("Cari kecamatan atau ibu kota");
    fireEvent.change(searchInput, { target: { value: "TidakAda" } });
    expect(
      screen.getByText("Tidak ada kecamatan yang cocok dengan kata kunci tersebut.")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Tampilkan Semua Kecamatan" })
    );
    expect(screen.getByText("Total (11 Kecamatan)")).toBeInTheDocument();
  });
});

describe("Error pages", () => {
  it("renders 404 NotFoundPage", () => {
    render(<NotFoundPage />);
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Halaman Tidak Ditemukan")).toBeInTheDocument();
  });

  it("renders RouteErrorPage and triggers reset", () => {
    const reset = vi.fn();
    render(
      <RouteErrorPage error={new Error("Koneksi terputus")} reset={reset} />
    );
    expect(screen.getByText("Koneksi terputus")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Muat Ulang" }));
    expect(reset).toHaveBeenCalledTimes(1);
  });

  it("renders GlobalErrorPage and triggers reset", () => {
    const reset = vi.fn();
    render(<GlobalErrorPage error={new Error("")} reset={reset} />);
    expect(
      screen.getByText("Aplikasi mengalami gangguan sementara.")
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Coba Lagi" }));
    expect(reset).toHaveBeenCalledTimes(1);
  });
});
