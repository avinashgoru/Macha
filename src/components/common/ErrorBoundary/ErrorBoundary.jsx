import React from 'react';
import { logger } from '../../../utils/logger';
import EmptyState from '../EmptyState/EmptyState';
import './ErrorBoundary.css';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    logger.logError(error, { 
      componentStack: errorInfo?.componentStack,
      boundary: 'ErrorBoundary'
    });
  }

  handleRecovery = () => {
    // Safe fallback action: return to home.
    // This breaks out of infinite route-crash loops.
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-wrapper" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="container" style={{ paddingTop: 'var(--space-12)' }}>
            <EmptyState 
              title="Something went wrong"
              message="We apologize for the inconvenience. A technical error has occurred."
              actionText="Return to Home"
              onAction={this.handleRecovery}
            />
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
