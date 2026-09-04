import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio introduction', () => {
  render(<App />);
  expect(screen.getByText(/Making complex/i)).toBeInTheDocument();
  expect(screen.getByText(/I'm Hunter Potter/i)).toBeInTheDocument();
});
