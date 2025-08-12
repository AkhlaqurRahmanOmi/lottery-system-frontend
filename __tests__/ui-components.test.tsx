import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

// Import components
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import Modal from '@/components/ui/modal';
import Card from '@/components/ui/card';
import LoadingSpinner from '@/components/ui/loading-spinner';
import DataTable from '@/components/ui/data-table';
import Select from '@/components/forms/select';
import Textarea from '@/components/forms/textarea';
import Checkbox from '@/components/forms/checkbox';
import FormField from '@/components/forms/form-field';

describe('UI Components', () => {
  describe('Button', () => {
    it('renders with correct text', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
    });

    it('handles click events', async () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      
      await userEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('shows loading state', () => {
      render(<Button loading>Loading button</Button>);
      expect(screen.getByRole('button')).toBeDisabled();
      expect(screen.getByRole('button')).toHaveClass('disabled:opacity-50');
    });

    it('applies variant classes correctly', () => {
      const { rerender } = render(<Button variant="primary">Primary</Button>);
      expect(screen.getByRole('button')).toHaveClass('bg-blue-600');

      rerender(<Button variant="danger">Danger</Button>);
      expect(screen.getByRole('button')).toHaveClass('bg-red-600');
    });
  });

  describe('Input', () => {
    it('renders with label', () => {
      render(<Input type="text" label="Test Input" value="" onChange={() => {}} />);
      expect(screen.getByLabelText('Test Input')).toBeInTheDocument();
    });

    it('shows required indicator', () => {
      render(<Input type="text" label="Required Input" value="" onChange={() => {}} required />);
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('displays error message', () => {
      render(
        <Input 
          type="text" 
          label="Error Input" 
          value="" 
          onChange={() => {}} 
          error="This field is required" 
        />
      );
      expect(screen.getByRole('alert')).toHaveTextContent('This field is required');
    });

    it('handles value changes', async () => {
      const handleChange = jest.fn();
      render(<Input type="text" label="Test Input" value="" onChange={handleChange} />);
      
      await userEvent.type(screen.getByLabelText('Test Input'), 'test value');
      expect(handleChange).toHaveBeenCalled();
    });
  });

  describe('Modal', () => {
    it('renders when open', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal">
          <p>Modal content</p>
        </Modal>
      );
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Modal content')).toBeInTheDocument();
    });

    it('does not render when closed', () => {
      render(
        <Modal isOpen={false} onClose={() => {}} title="Test Modal">
          <p>Modal content</p>
        </Modal>
      );
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('calls onClose when close button is clicked', async () => {
      const handleClose = jest.fn();
      render(
        <Modal isOpen={true} onClose={handleClose} title="Test Modal">
          <p>Modal content</p>
        </Modal>
      );
      
      await userEvent.click(screen.getByLabelText('Close modal'));
      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when escape key is pressed', () => {
      const handleClose = jest.fn();
      render(
        <Modal isOpen={true} onClose={handleClose} title="Test Modal">
          <p>Modal content</p>
        </Modal>
      );
      
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Card', () => {
    it('renders children correctly', () => {
      render(
        <Card>
          <h2>Card Title</h2>
          <p>Card content</p>
        </Card>
      );
      expect(screen.getByText('Card Title')).toBeInTheDocument();
      expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('applies padding classes correctly', () => {
      const { container } = render(<Card padding="lg">Content</Card>);
      expect(container.firstChild).toHaveClass('p-8');
    });

    it('applies shadow classes correctly', () => {
      const { container } = render(<Card shadow="lg">Content</Card>);
      expect(container.firstChild).toHaveClass('shadow-lg');
    });
  });

  describe('LoadingSpinner', () => {
    it('renders with default props', () => {
      render(<LoadingSpinner />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('renders with text', () => {
      render(<LoadingSpinner text="Loading data..." />);
      expect(screen.getByText('Loading data...')).toBeInTheDocument();
    });

    it('applies size classes correctly', () => {
      const { container } = render(<LoadingSpinner size="lg" />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveClass('h-8', 'w-8');
    });
  });

  describe('Select', () => {
    const options = [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
      { value: '3', label: 'Option 3' },
    ];

    it('renders with options', () => {
      render(
        <Select 
          label="Test Select" 
          value="" 
          onChange={() => {}} 
          options={options} 
        />
      );
      expect(screen.getByLabelText('Test Select')).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Option 1' })).toBeInTheDocument();
    });

    it('handles value changes', async () => {
      const handleChange = jest.fn();
      render(
        <Select 
          label="Test Select" 
          value="" 
          onChange={handleChange} 
          options={options} 
        />
      );
      
      await userEvent.selectOptions(screen.getByLabelText('Test Select'), '2');
      expect(handleChange).toHaveBeenCalledWith('2');
    });
  });

  describe('Textarea', () => {
    it('renders with label', () => {
      render(<Textarea label="Test Textarea" value="" onChange={() => {}} />);
      expect(screen.getByLabelText('Test Textarea')).toBeInTheDocument();
    });

    it('shows character count when maxLength is set', () => {
      render(
        <Textarea 
          label="Test Textarea" 
          value="Hello" 
          onChange={() => {}} 
          maxLength={100} 
        />
      );
      expect(screen.getByText('5/100')).toBeInTheDocument();
    });

    it('handles value changes', async () => {
      const handleChange = jest.fn();
      render(<Textarea label="Test Textarea" value="" onChange={handleChange} />);
      
      await userEvent.type(screen.getByLabelText('Test Textarea'), 'test content');
      expect(handleChange).toHaveBeenCalled();
    });
  });

  describe('Checkbox', () => {
    it('renders with label', () => {
      render(<Checkbox label="Test Checkbox" checked={false} onChange={() => {}} />);
      expect(screen.getByLabelText('Test Checkbox')).toBeInTheDocument();
    });

    it('handles checked state changes', async () => {
      const handleChange = jest.fn();
      render(<Checkbox label="Test Checkbox" checked={false} onChange={handleChange} />);
      
      await userEvent.click(screen.getByLabelText('Test Checkbox'));
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('shows help text', () => {
      render(
        <Checkbox 
          label="Test Checkbox" 
          checked={false} 
          onChange={() => {}} 
          helpText="This is help text" 
        />
      );
      expect(screen.getByText('This is help text')).toBeInTheDocument();
    });
  });

  describe('FormField', () => {
    it('renders label and children', () => {
      render(
        <FormField label="Test Field">
          <input type="text" />
        </FormField>
      );
      expect(screen.getByText('Test Field')).toBeInTheDocument();
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('shows required indicator', () => {
      render(
        <FormField label="Required Field" required>
          <input type="text" />
        </FormField>
      );
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('displays error message', () => {
      render(
        <FormField label="Error Field" error="Field is required">
          <input type="text" />
        </FormField>
      );
      expect(screen.getByRole('alert')).toHaveTextContent('Field is required');
    });
  });

  describe('DataTable', () => {
    const mockData = [
      { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Inactive' },
    ];

    const mockColumns = [
      { key: 'name' as keyof typeof mockData[0], label: 'Name', sortable: true },
      { key: 'email' as keyof typeof mockData[0], label: 'Email', filterable: true },
      { key: 'status' as keyof typeof mockData[0], label: 'Status' },
    ];

    it('renders table with data', () => {
      render(<DataTable data={mockData} columns={mockColumns} />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('jane@example.com')).toBeInTheDocument();
    });

    it('shows loading state', () => {
      render(<DataTable data={[]} columns={mockColumns} loading />);
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('shows empty message when no data', () => {
      render(<DataTable data={[]} columns={mockColumns} emptyMessage="No records found" />);
      expect(screen.getByText('No records found')).toBeInTheDocument();
    });

    it('renders sortable columns with sort icons', () => {
      render(<DataTable data={mockData} columns={mockColumns} />);
      const nameHeader = screen.getByText('Name').closest('th');
      expect(nameHeader).toHaveClass('cursor-pointer');
    });

    it('renders filter inputs for filterable columns', () => {
      render(<DataTable data={mockData} columns={mockColumns} />);
      expect(screen.getByPlaceholderText('Filter by Email')).toBeInTheDocument();
    });
  });
});

// Accessibility tests
describe('Accessibility', () => {
  it('Button has proper ARIA attributes', () => {
    render(<Button aria-label="Custom button label">Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Custom button label');
  });

  it('Input has proper ARIA attributes', () => {
    render(
      <Input 
        type="text" 
        label="Test Input" 
        value="" 
        onChange={() => {}} 
        error="Error message"
      />
    );
    const input = screen.getByLabelText('Test Input');
    expect(input).toHaveAttribute('aria-describedby');
  });

  it('Modal has proper ARIA attributes', () => {
    render(
      <Modal isOpen={true} onClose={() => {}} title="Test Modal">
        Content
      </Modal>
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby');
  });

  it('Form fields have proper associations', () => {
    render(
      <FormField label="Test Field" error="Error message">
        <input type="text" />
      </FormField>
    );
    const errorMessage = screen.getByRole('alert');
    expect(errorMessage).toHaveAttribute('aria-live', 'polite');
  });
});