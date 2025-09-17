import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '../index';

describe('Input Component', () => {
  it('should render input with label', () => {
    render(<Input label="Username" />);
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
  });

  it('should render input without label', () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('should render with icon', () => {
    const TestIcon = () => <span data-testid="test-icon">🔍</span>;
    render(<Input icon={<TestIcon />} />);
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });

  it('should handle user input', async () => {
    render(<Input />);
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'Hello World');
    expect(input).toHaveValue('Hello World');
  });

  it('should handle disabled state', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('should merge custom className with default styles', () => {
    render(<Input className="custom-class" />);
    const inputContainer = screen.getByRole('textbox').parentElement;
    expect(inputContainer).toHaveClass('custom-class');
    expect(inputContainer).toHaveClass('flex');
  });

  it('should handle onChange event', async () => {
    const handleChange = jest.fn();
    render(<Input onChange={handleChange} />);
    
    await userEvent.type(screen.getByRole('textbox'), 'a');
    expect(handleChange).toHaveBeenCalled();
  });

  it('should apply correct default styles', () => {
    render(<Input label="Test" />);
    const label = screen.getByText('Test');
    const input = screen.getByRole('textbox');
    
    expect(label).toHaveClass('text-[#2c3e50]', 'font-bold');
    expect(input).toHaveClass('w-full', 'h-full', 'outline-none', 'text-[#2c3e50]');
  });
});