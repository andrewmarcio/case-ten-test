import { render, screen } from '@testing-library/react';
import { Badge } from '../index';

describe('Badge Component', () => {
  it('should render badge with children', () => {
    render(<Badge>3</Badge>);
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('should apply correct styling', () => {
    render(<Badge>Test</Badge>);
    const badge = screen.getByText('Test');
    expect(badge).toHaveClass('flex', 'justify-center', 'items-center', 'w-8', 'rounded-xl', 'bg-white', 'p-1', 'text-sm');
  });

  it('should render with multiple children', () => {
    render(<Badge><span>5</span></Badge>);
    expect(screen.getByText('5')).toBeInTheDocument();
  });
});