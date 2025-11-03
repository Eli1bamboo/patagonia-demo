import { render, screen } from '@testing-library/react';
import Results from './Results';

jest.mock('./PhraseCard', () => {
  return function MockPhraseCard({ phrase }) {
    return <div data-testid="phrase-card">{phrase.text}</div>;
  };
});

jest.mock('../context/PhrasesContext', () => ({
  usePhrases: jest.fn()
}));

const mockUsePhrases = require('../context/PhrasesContext').usePhrases;

beforeEach(() => {
  mockUsePhrases.mockClear();
});

test('renders NoResults when empty', () => {
  mockUsePhrases.mockReturnValue({
    phrases: [],
    filteredPhrases: [],
    searchTerm: '',
    addPhrase: jest.fn(),
    deletePhrase: jest.fn(),
    setSearchTerm: jest.fn()
  });

  render(<Results />);
  expect(screen.getByText('No phrases added yet')).toBeInTheDocument();
});

test('renders phrase cards', () => {
  const mockPhrases = [
    { id: 1, text: 'First phrase', createdAt: '1/1/2024' },
    { id: 2, text: 'Second phrase', createdAt: '1/1/2024' }
  ];

  mockUsePhrases.mockReturnValue({
    phrases: mockPhrases,
    filteredPhrases: mockPhrases,
    searchTerm: '',
    addPhrase: jest.fn(),
    deletePhrase: jest.fn(),
    setSearchTerm: jest.fn()
  });

  render(<Results />);
  expect(screen.getAllByTestId('phrase-card')).toHaveLength(2);
});

