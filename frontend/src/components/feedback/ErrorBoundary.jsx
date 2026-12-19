import { Component } from "react";
import ErrorState from "./ErrorState";
export default class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    this.props.onError?.(error, info);
  }
  render() {
    return this.state.hasError ? (
      <ErrorState onRetry={() => this.setState({ hasError: false })} />
    ) : (
      this.props.children
    );
  }
}
