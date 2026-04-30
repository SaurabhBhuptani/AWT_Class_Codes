import React from 'react';
import { logApi } from '../api/logApi';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Client error boundary:', error, info);
    logApi.clientError({
      message: error?.message || 'Unknown client error',
      stack: error?.stack || '',
      info: JSON.stringify(info || {}),
      path: window.location.pathname,
    }).catch(() => {});
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24 }}>
          <h2>Something went wrong.</h2>
          <p>Refresh the page and try again.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
