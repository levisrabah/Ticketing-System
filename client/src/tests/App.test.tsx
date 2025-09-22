import { render, screen } from '@testing-library/react';
import App from '../App';

it('renders the main app', () => {
  render(<App />);
  expect(screen.getByText(/KUSDA Church Choir Music Concert/i)).toBeInTheDocument();
});
