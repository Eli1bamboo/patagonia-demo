import { render, screen } from '@testing-library/react';
import NoResults from './NoResults';

test('displays no phrases message when hasPhrases is false', () => {
  render(<NoResults hasPhrases={false} />);
  
  expect(screen.getByText('No phrases added yet')).toBeInTheDocument();
  expect(screen.getByText('Be the first one adding your phrase')).toBeInTheDocument();
});

test('displays no results message when hasPhrases is true', () => {
  render(<NoResults hasPhrases={true} />);
  
  expect(screen.getByText('No results found')).toBeInTheDocument();
  expect(screen.getByText('Try another search')).toBeInTheDocument();
});

