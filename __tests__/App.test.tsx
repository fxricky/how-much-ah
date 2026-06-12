import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import App from '../App';

describe('UI rendering', () => {
  it('renders the title', async () => {
    await render(<App />);
    expect(screen.getByText('HowMuchWor')).toBeTruthy();
  });

  it('renders all 8 currency options', async () => {
    await render(<App />);
    const codes = ['SGD', 'MYR', 'USD', 'EUR', 'JPY', 'GBP', 'THB', 'IDR'];
    codes.forEach(code => {
      expect(screen.getByText(code)).toBeTruthy();
    });
  });

  it('renders Total Price and Number of Pax inputs', async () => {
    await render(<App />);
    expect(screen.getByText('Total Price')).toBeTruthy();
    expect(screen.getByText('Number of Pax')).toBeTruthy();
    expect(screen.getByPlaceholderText('0.00')).toBeTruthy();
    expect(screen.getByPlaceholderText('0')).toBeTruthy();
  });

  it('shows Calculate button', async () => {
    await render(<App />);
    expect(screen.getByText('Calculate')).toBeTruthy();
  });

  it('does not show result before calculation', async () => {
    await render(<App />);
    expect(screen.queryByText('Each pays')).toBeNull();
  });
});

describe('Calculation', () => {
  it('calculates cost per pax with integers', async () => {
    await render(<App />);
    await fireEvent.changeText(screen.getByPlaceholderText('0.00'), '200');
    await fireEvent.changeText(screen.getByPlaceholderText('0'), '4');
    await fireEvent.press(screen.getByText('Calculate'));
    expect(screen.getByText('S$ 50.00')).toBeTruthy();
  });

  it('handles decimal total correctly', async () => {
    await render(<App />);
    await fireEvent.changeText(screen.getByPlaceholderText('0.00'), '99.80');
    await fireEvent.changeText(screen.getByPlaceholderText('0'), '3');
    await fireEvent.press(screen.getByText('Calculate'));
    expect(screen.getByText('S$ 33.27')).toBeTruthy();
  });

  it('uses correct currency symbol when switching currency', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByText('USD'));
    await fireEvent.changeText(screen.getByPlaceholderText('0.00'), '50');
    await fireEvent.changeText(screen.getByPlaceholderText('0'), '2');
    await fireEvent.press(screen.getByText('Calculate'));
    expect(screen.getByText('$ 25.00')).toBeTruthy();
  });
});

describe('Edge cases', () => {
  it('shows nothing for empty inputs', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByText('Calculate'));
    expect(screen.queryByText('Each pays')).toBeNull();
  });

  it('shows nothing for zero pax', async () => {
    await render(<App />);
    await fireEvent.changeText(screen.getByPlaceholderText('0.00'), '100');
    await fireEvent.changeText(screen.getByPlaceholderText('0'), '0');
    await fireEvent.press(screen.getByText('Calculate'));
    expect(screen.queryByText('Each pays')).toBeNull();
  });

  it('shows nothing for non-numeric input', async () => {
    await render(<App />);
    await fireEvent.changeText(screen.getByPlaceholderText('0.00'), 'abc');
    await fireEvent.press(screen.getByText('Calculate'));
    expect(screen.queryByText('Each pays')).toBeNull();
  });
});
