import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from './SearchBar';

jest.mock('../context/PhrasesContext', () => ({
  usePhrases: jest.fn()
}));

const mockUsePhrases = require('../context/PhrasesContext').usePhrases;
const mockSetSearchTerm = jest.fn();

beforeEach(() => {
  mockSetSearchTerm.mockClear();
  mockUsePhrases.mockClear();
});

test('renders search input', () => {
  mockUsePhrases.mockReturnValue({
    searchTerm: '',
    setSearchTerm: mockSetSearchTerm
  });

  render(<SearchBar />);
  expect(screen.getByPlaceholderText('Search phrases...')).toBeInTheDocument();
});

test('updates search term', async () => {
  const user = userEvent.setup();
  
  mockUsePhrases.mockReturnValue({
    searchTerm: '',
    setSearchTerm: mockSetSearchTerm
  });
  
  render(<SearchBar />);
  await user.type(screen.getByPlaceholderText('Search phrases...'), 'test');
  
  expect(mockSetSearchTerm).toHaveBeenCalled();
});

test('clears search', async () => {
  const user = userEvent.setup();
  
  mockUsePhrases.mockReturnValue({
    searchTerm: 'test',
    setSearchTerm: mockSetSearchTerm
  });
  
  render(<SearchBar />);
  await user.click(screen.getByLabelText('Clear'));
  
  expect(mockSetSearchTerm).toHaveBeenCalledWith('');
});

