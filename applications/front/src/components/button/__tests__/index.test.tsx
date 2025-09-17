import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../index';

describe('Button Component', () => {
  it('should render button with children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should apply base color variant by default', () => {
    render(<Button>Default Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('border-[#34495e99]');
    expect(button).toHaveClass('text-[#34495e]');
  });

  it('should apply info color variant', () => {
    render(<Button color="info">Info Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('border-[#2980b999]');
    expect(button).toHaveClass('text-[#2980b9]');
  });

  it('should apply success color variant', () => {
    render(<Button color="success">Success Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('border-[#2ecc7199]');
    expect(button).toHaveClass('text-[#27ae60]');
  });

  it('should handle click events', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Clickable</Button>);
    
    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should be disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled Button</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('should merge custom className with default styles', () => {
    render(<Button className="custom-class">Custom Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
    expect(button).toHaveClass('w-full');
  });
});