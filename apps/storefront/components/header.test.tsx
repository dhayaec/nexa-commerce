import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "./header";

const useAuthMock = vi.fn();
vi.mock("@/contexts/auth-context", () => ({
  AuthProvider: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  useAuth: () => useAuthMock(),
}));

describe("Header", () => {
  beforeEach(() => useAuthMock.mockReset());

  it("renders brand and navigation links when logged out", () => {
    useAuthMock.mockReturnValue({ token: null, logout: vi.fn() });
    render(<Header />);
    expect(screen.getByText(/NexaCommerce/i)).toBeInTheDocument();
    expect(screen.getByText(/Products/i)).toBeInTheDocument();
    expect(screen.getByText(/Cart/i)).toBeInTheDocument();
    expect(screen.getByText(/Sign in/i)).toBeInTheDocument();
  });

  it("shows sign out when logged in", () => {
    useAuthMock.mockReturnValue({ token: "abc", logout: vi.fn() });
    render(<Header />);
    expect(screen.getByText(/Orders/i)).toBeInTheDocument();
    expect(screen.getByText(/Sign out/i)).toBeInTheDocument();
    expect(screen.queryByText(/Sign in/i)).not.toBeInTheDocument();
  });
});