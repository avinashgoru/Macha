import React from 'react';
import { formatCurrency } from '../../../utils/formatCurrency';
import './OptionGroup.css';

export default function OptionGroup({ option, selectedValue, onChange, disabled }) {
  return (
    <fieldset className="option-group" disabled={disabled}>
      <legend className="option-group-legend">{option.name}</legend>
      <div className="option-group-controls">
        {option.choices.map((choice) => {
          const isSelected = selectedValue === choice.id;
          const inputId = `${option.id}-${choice.id}`;
          
          return (
            <div key={choice.id} className="option-choice">
              <input
                type="radio"
                id={inputId}
                name={option.id}
                value={choice.id}
                checked={isSelected}
                onChange={() => onChange(option.id, choice.id)}
                className="option-radio-input sr-only"
              />
              <label 
                htmlFor={inputId} 
                className={`option-label ${isSelected ? 'is-selected' : ''}`}
              >
                <span className="option-label-text">{choice.label}</span>
                {choice.priceAdjustment > 0 && (
                  <span className="option-price-adj">
                    +{formatCurrency(choice.priceAdjustment)}
                  </span>
                )}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
