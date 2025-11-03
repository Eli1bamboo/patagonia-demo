import { render, screen } from '@testing-library/react';
import App from './App';
import { PhrasesProvider } from './context/PhrasesContext';

test('renders app', () => {
  render(
    <PhrasesProvider>
      <App />
    </PhrasesProvider>
  );

  expect(screen.getByText('Phrase Manager')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Add a phrase...')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Search phrases...')).toBeInTheDocument();
});
