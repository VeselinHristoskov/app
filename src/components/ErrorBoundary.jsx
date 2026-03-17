import { Component } from "react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            padding: 40,
            textAlign: "center",
            color: "#EF4444",
            background: "#0A0A0F",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <h1 style={{ fontSize: 20, fontWeight: 600 }}>
            Something went wrong
          </h1>
          <p style={{ color: "#999", fontSize: 14 }}>
            Please refresh the page to continue.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            style={{
              padding: "8px 20px",
              background: "#1A1A24",
              border: "1px solid #2A2A3A",
              color: "#E8E6E3",
              borderRadius: 6,
              fontSize: 14,
            }}
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
