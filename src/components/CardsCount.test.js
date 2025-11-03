import { render, screen } from '@testing-library/react';
import CardsCount from './CardsCount';

jest.mock('../context/PhrasesContext', () => ({
  usePhrases: jest.fn()
}));

const mockUsePhrases = require('../context/PhrasesContext').usePhrases;

test('displays total count', () => {
  mockUsePhrases.mockReturnValue({
    phrases: [
      { id: 1, text: 'First phrase', createdAt: '1/1/2024' },
      { id: 2, text: 'Second phrase', createdAt: '1/1/2024' }
    ],
    filteredPhrases: [
      { id: 1, text: 'First phrase', createdAt: '1/1/2024' },
      { id: 2, text: 'Second phrase', createdAt: '1/1/2024' }
    ],
    searchTerm: '',
    addPhrase: jest.fn(),
    deletePhrase: jest.fn(),
    setSearchTerm: jest.fn()
  });

  render(<CardsCount />);
  expect(screen.getByText('2 phrases')).toBeInTheDocument();
});

