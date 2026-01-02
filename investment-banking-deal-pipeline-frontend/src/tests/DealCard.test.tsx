import { render, screen } from '@testing-library/react';
import DealCard from '../components/kanban/DealCard';
import { MemoryRouter } from 'react-router-dom';

test('renders deal client name', () => {
  localStorage.setItem('role', 'ADMIN');

  const deal = {
    id: '1',
    clientName: 'ABC Corp',
    dealType: 'M&A',
    sector: 'IT',
    dealValue: 100000,
  };

  render(
    <MemoryRouter>
      <DealCard deal={deal as any} refreshDeals={() => {}} />
    </MemoryRouter>
  );

  expect(screen.getByText('ABC Corp')).toBeInTheDocument();
});
