import { render, screen } from '@testing-library/react';
import { StepColumn } from '../index';

describe('StepColumn Component', () => {
  describe('Container', () => {
    it('should render container with children', () => {
      render(
        <StepColumn.Container>
          <div>Container content</div>
        </StepColumn.Container>
      );
      expect(screen.getByText('Container content')).toBeInTheDocument();
    });

    it('should apply base variant by default', () => {
      render(
        <StepColumn.Container>
          <div>Content</div>
        </StepColumn.Container>
      );
      const container = screen.getByText('Content').parentElement;
      expect(container).toHaveClass('bg-[#2c3e5080]');
    });

    it('should apply info variant', () => {
      render(
        <StepColumn.Container variant="info">
          <div>Content</div>
        </StepColumn.Container>
      );
      const container = screen.getByText('Content').parentElement;
      expect(container).toHaveClass('bg-[#3498db80]');
    });

    it('should apply success variant', () => {
      render(
        <StepColumn.Container variant="success">
          <div>Content</div>
        </StepColumn.Container>
      );
      const container = screen.getByText('Content').parentElement;
      expect(container).toHaveClass('bg-[#1abc9c80]');
    });

    it('should merge custom className with default styles', () => {
      render(
        <StepColumn.Container className="custom-class">
          <div>Content</div>
        </StepColumn.Container>
      );
      const container = screen.getByText('Content').parentElement;
      expect(container).toHaveClass('custom-class');
      expect(container).toHaveClass('flex', 'flex-col');
    });
  });

  describe('Header', () => {
    it('should render header with children', () => {
      render(
        <StepColumn.Header>
          <span>Header content</span>
        </StepColumn.Header>
      );
      expect(screen.getByText('Header content')).toBeInTheDocument();
    });

    it('should apply correct styling', () => {
      render(
        <StepColumn.Header>
          <span>Header</span>
        </StepColumn.Header>
      );
      const header = screen.getByText('Header').parentElement;
      expect(header).toHaveClass('flex', 'justify-start', 'font-bold', 'text-[#222f3e]');
    });
  });

  describe('Content', () => {
    it('should render content with children', () => {
      render(
        <StepColumn.Content>
          <div>Content section</div>
        </StepColumn.Content>
      );
      expect(screen.getByText('Content section')).toBeInTheDocument();
    });

    it('should apply correct styling', () => {
      render(
        <StepColumn.Content>
          <div>Content</div>
        </StepColumn.Content>
      );
      const content = screen.getByText('Content').parentElement;
      expect(content).toHaveClass('flex', 'flex-col', 'flex-1', 'gap-2');
    });

    it('should handle additional props', () => {
      render(
        <StepColumn.Content data-testid="content-section">
          <div>Content</div>
        </StepColumn.Content>
      );
      expect(screen.getByTestId('content-section')).toBeInTheDocument();
    });
  });

  describe('Integration', () => {
    it('should render full component structure', () => {
      render(
        <StepColumn.Container>
          <StepColumn.Header>Column Title</StepColumn.Header>
          <StepColumn.Content>
            <div>Item 1</div>
            <div>Item 2</div>
          </StepColumn.Content>
        </StepColumn.Container>
      );

      expect(screen.getByText('Column Title')).toBeInTheDocument();
      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });
  });
});