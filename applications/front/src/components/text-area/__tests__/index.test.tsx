import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Textarea } from '../index';

describe('Textarea Component', () => {
  it('should render textarea with label', () => {
    render(<Textarea label="Description" />);
    expect(screen.getByLabelText('Description')).toBeInTheDocument();
  });

  it('should render textarea without label', () => {
    render(<Textarea placeholder="Enter description" />);
    expect(screen.getByPlaceholderText('Enter description')).toBeInTheDocument();
  });

  it('should handle user input', async () => {
    render(<Textarea />);
    const textarea = screen.getByRole('textbox');
    await userEvent.type(textarea, 'Hello World');
    expect(textarea).toHaveValue('Hello World');
  });

  it('should handle disabled state', () => {
    render(<Textarea disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('should merge custom className with default styles', () => {
    render(<Textarea className="custom-class" />);
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveClass('custom-class');
    expect(textarea).toHaveClass('flex');
  });

  it('should handle onChange event', async () => {
    const handleChange = jest.fn();
    render(<Textarea onChange={handleChange} />);
    
    await userEvent.type(screen.getByRole('textbox'), 'a');
    expect(handleChange).toHaveBeenCalled();
  });

  it('should apply correct default styles', () => {
    render(<Textarea label="Test" />);
    const label = screen.getByText('Test');
    const textarea = screen.getByRole('textbox');
    
    expect(label).toHaveClass('text-[#2c3e50]', 'font-bold');
    expect(textarea).toHaveClass('rounded-xl', 'border', 'text-[#2c3e50]');
  });

  it('should handle rows prop', () => {
    render(<Textarea rows={5} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('rows', '5');
  });
});