"use client";

import React from "react";

type Props = {
  children: React.ReactNode;
  fallback: React.ReactNode;
  onError?: (error: Error) => void;
};

type State = { hasError: boolean };

/**
 * Generic error boundary. Used to contain failures in the 3D scene (e.g. a
 * browser that cannot create a WebGL context) so they degrade gracefully
 * instead of taking down the entire application.
 */
export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    this.props.onError?.(error);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
