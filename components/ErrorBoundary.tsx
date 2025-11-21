import React, { Component, ErrorInfo, ReactNode } from "react";
import FallbackScreen from "./FallbackScreen";

interface ErrorBoundaryProps {
  children?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.log("[ERROR_BOUNDARY]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <FallbackScreen />;
    }
    return this.props.children;
  }
}