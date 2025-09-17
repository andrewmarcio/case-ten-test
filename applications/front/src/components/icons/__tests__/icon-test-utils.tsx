import { render, screen } from '@testing-library/react';
import type React from 'react';

export const renderIconTest = (IconComponent: React.FC<React.ComponentProps<'svg'>>, testId: string) => {
  describe(`${testId} Icon Component`, () => {
    it('should render successfully', () => {
      render(<IconComponent data-testid={testId} />);
      const icon = screen.getByTestId(testId);
      expect(icon).toBeInTheDocument();
      expect(icon.tagName.toLowerCase()).toBe('svg');
    });

    it('should accept and apply custom props', () => {
      const customClass = 'custom-class';
      const customColor = '#FF0000';
      render(
        <IconComponent
          data-testid={testId}
          className={customClass}
          fill={customColor}
        />
      );
      
      const icon = screen.getByTestId(testId);
      expect(icon).toHaveClass(customClass);
      expect(icon).toHaveAttribute('fill', customColor);
    });

    it('should have proper default attributes', () => {
      render(<IconComponent data-testid={testId} />);
      const icon = screen.getByTestId(testId);
      expect(icon).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg');
      expect(icon).toHaveAttribute('viewBox');
    });
  });
};