import { render, screen } from '@testing-library/react';
import AppHeader from './AppHeader';

test('renders header with title and subtitle', () => {
  render(<AppHeader />);
  
  expect(screen.getByText('Phrase Manager')).toBeInTheDocument();
  expect(screen.getByText('This is a demo for IT Patagonia')).toBeInTheDocument();
});

