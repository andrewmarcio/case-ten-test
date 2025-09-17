import { render, screen } from '@testing-library/react';
import { Check, CheckList, Close, Edit, Search, Spinner } from '../index';
import { renderIconTest } from './icon-test-utils';

renderIconTest(Check, 'check-icon');
renderIconTest(CheckList, 'check-list-icon');
renderIconTest(Close, 'close-icon');
renderIconTest(Edit, 'edit-icon');
renderIconTest(Search, 'search-icon');
renderIconTest(Spinner, 'spinner-icon');

// Additional tests for specific icons if needed
describe('Spinner Icon', () => {
  it('should have animation classes', () => {
    render(<Spinner data-testid="spinner" />);
    const spinner = screen.getByTestId('spinner');
    expect(spinner).toHaveClass('animate-spin');
  });
});