import { render, screen } from '@testing-library/react';
import DealsPage from '../pages/deals/DealsPage';

test('renders Deal Pipeline heading', () => {
  render(<DealsPage />);
  expect(screen.getByText('Deal Pipeline')).toBeInTheDocument();
});
