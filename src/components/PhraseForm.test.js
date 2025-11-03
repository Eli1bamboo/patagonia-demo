import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PhraseForm from './PhraseForm';

const mockAddPhrase = jest.fn();

jest.mock('../context/PhrasesContext', () => ({
  usePhrases: () => ({
    addPhrase: mockAddPhrase
  })
}));

beforeEach(() => {
  mockAddPhrase.mockClear();
});

test('renders form', () => {
  render(<PhraseForm />);
  expect(screen.getByPlaceholderText('Add a phrase...')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /add phrase/i })).toBeInTheDocument();
});

test('submit button is disabled when empty', () => {
  render(<PhraseForm />);
  expect(screen.getByRole('button', { name: /add phrase/i })).toBeDisabled();
});

test('calls addPhrase on submit', async () => {
  const user = userEvent.setup();
  render(<PhraseForm />);
  
  const input = screen.getByPlaceholderText('Add a phrase...');
  await user.type(input, 'New phrase');
  await user.click(screen.getByRole('button', { name: /add phrase/i }));
  
  expect(mockAddPhrase).toHaveBeenCalledWith('New phrase');
});

