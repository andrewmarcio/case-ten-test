import { render, screen } from '@testing-library/react';
import { SearchContainer } from '../index';

describe('SearchContainer Component', () => {
  it('should render with children', () => {
    render(
      <SearchContainer>
        <div>Search content</div>
      </SearchContainer>
    );
    expect(screen.getByText('Search content')).toBeInTheDocument();
  });

  it('should apply correct styling', () => {
    render(
      <SearchContainer>
        <div>Content</div>
      </SearchContainer>
    );
    
    const container = screen.getByRole('banner');
    expect(container).toHaveClass('flex', 'flex-row', 'items-center', 'w-full', 'h-[3rem]');
  });

  it('should render multiple children', () => {
    render(
      <SearchContainer>
        <div>Item 1</div>
        <div>Item 2</div>
      </SearchContainer>
    );
    
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });
});