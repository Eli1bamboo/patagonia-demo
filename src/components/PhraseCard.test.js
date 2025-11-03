import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PhraseCard from './PhraseCard';

const mockPhrase = {
  id: 1,
  text: 'Test phrase',
  createdAt: '1/1/2024'
};

const mockDeletePhrase = jest.fn();

jest.mock('../context/PhrasesContext', () => ({
  usePhrases: () => ({
    deletePhrase: mockDeletePhrase
  })
}));

test('renders phrase text and date', () => {
  render(<PhraseCard phrase={mockPhrase} />);
  
  expect(screen.getByText('Test phrase')).toBeInTheDocument();
  expect(screen.getByText('1/1/2024')).toBeInTheDocument();
});

test('calls deletePhrase when remove button is clicked', async () => {
  const user = userEvent.setup();
  render(<PhraseCard phrase={mockPhrase} />);
  
  await user.click(screen.getByLabelText('Remove'));
  expect(mockDeletePhrase).toHaveBeenCalledWith(1);
});

test('renders remove button with correct aria-label', () => {
  render(<PhraseCard phrase={mockPhrase} />);
  
  const removeButton = screen.getByLabelText('Remove');
  expect(removeButton).toBeInTheDocument();
  expect(removeButton).toHaveTextContent('Remove');
});

