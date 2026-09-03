import React from 'react';
import './EmptyState.css';
import Button from '../../buttons/Button/Button';

export default function EmptyState({ 
  title = "No results found", 
  message = "There is nothing to display here at the moment.", 
  actionText, 
  actionTo,
  onAction 
}) {
  return (
    <div className="empty-state-container container">
      <div className="empty-state-content">
        <h2 className="empty-state-title">{title}</h2>
        <p className="empty-state-message text-muted">{message}</p>
        
        {(actionText && (actionTo || onAction)) && (
          <div className="empty-state-actions">
            <Button 
              variant="secondary" 
              to={actionTo}
              onClick={onAction}
            >
              {actionText}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
