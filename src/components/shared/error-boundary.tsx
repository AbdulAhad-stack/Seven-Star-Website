"use client";
import { Component, type ReactNode } from "react";
import { logError } from "@/lib/logger";

/** A crash inside one section shows its name and leaves the rest of the page working. */
export class ErrorBoundary extends Component<{ name: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error) {
    logError(this.props.name, error);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return <p role="alert" className="p-6 text-center text-muted-foreground">The {this.props.name} section could not load. Refresh the page.</p>;
  }
}
