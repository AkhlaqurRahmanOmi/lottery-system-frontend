'use client';

import React, { useState } from 'react';
import {
  Button,
  Input,
  Modal,
  Card,
  LoadingSpinner,
  DataTable,
  useToast,
} from '@/components/ui';
import {
  Select,
  Textarea,
  Checkbox,
  FormField,
} from '@/components/forms';
import {
  Container,
  Grid,
  GridItem,
  Stack,
} from '@/components/layout';

// Example data for DataTable
const sampleData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Inactive', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'Active', role: 'User' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', status: 'Active', role: 'Admin' },
];

const tableColumns = [
  { key: 'name' as keyof typeof sampleData[0], label: 'Name', sortable: true, filterable: true },
  { key: 'email' as keyof typeof sampleData[0], label: 'Email', filterable: true },
  { 
    key: 'status' as keyof typeof sampleData[0], 
    label: 'Status',
    render: (value: string) => (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
        value === 'Active' 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
      }`}>
        {value}
      </span>
    )
  },
  { key: 'role' as keyof typeof sampleData[0], label: 'Role', sortable: true },
];

const selectOptions = [
  { value: 'admin', label: 'Administrator' },
  { value: 'user', label: 'Regular User' },
  { value: 'moderator', label: 'Moderator' },
];

export default function ComponentExamples() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    description: '',
    agreed: false,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const { success, error, warning, info } = useToast();

  const handleFormSubmit = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    success('Form submitted!', 'Your data has been saved successfully.');
    setIsModalOpen(false);
  };

  const handleSort = (column: string, direction: 'asc' | 'desc') => {
    setSortColumn(column);
    setSortDirection(direction);
  };

  const showToastExamples = () => {
    success('Success Toast', 'This is a success message');
    setTimeout(() => error('Error Toast', 'This is an error message'), 1000);
    setTimeout(() => warning('Warning Toast', 'This is a warning message'), 2000);
    setTimeout(() => info('Info Toast', 'This is an info message'), 3000);
  };

  return (
    <Container size="xl" className="py-8">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            UI Component Library Examples
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            This page demonstrates all the components in the shared UI library with 
            various configurations and use cases.
          </p>
        </div>

        {/* Buttons Section */}
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Buttons</h2>
          <Grid cols={2} gap="lg" responsive={{ sm: 1, lg: 2 }}>
            <GridItem>
              <h3 className="text-lg font-medium mb-4">Variants</h3>
              <Stack direction="vertical" spacing="sm">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="danger">Danger Button</Button>
                <Button variant="ghost">Ghost Button</Button>
              </Stack>
            </GridItem>
            <GridItem>
              <h3 className="text-lg font-medium mb-4">Sizes & States</h3>
              <Stack direction="vertical" spacing="sm">
                <Button size="sm">Small Button</Button>
                <Button size="md">Medium Button</Button>
                <Button size="lg">Large Button</Button>
                <Button loading>Loading Button</Button>
                <Button disabled>Disabled Button</Button>
              </Stack>
            </GridItem>
          </Grid>
        </Card>

        {/* Form Components Section */}
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Form Components</h2>
          <Grid cols={2} gap="lg" responsive={{ sm: 1, lg: 2 }}>
            <GridItem>
              <Stack direction="vertical" spacing="md">
                <Input
                  type="text"
                  label="Full Name"
                  value={formData.name}
                  onChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
                  placeholder="Enter your full name"
                  required
                />
                
                <Input
                  type="email"
                  label="Email Address"
                  value={formData.email}
                  onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
                  placeholder="Enter your email"
                  error={formData.email && !formData.email.includes('@') ? 'Please enter a valid email' : undefined}
                />

                <Select
                  label="Role"
                  value={formData.role}
                  onChange={(value) => setFormData(prev => ({ ...prev, role: String(value) }))}
                  options={selectOptions}
                  placeholder="Select a role"
                />
              </Stack>
            </GridItem>
            <GridItem>
              <Stack direction="vertical" spacing="md">
                <Textarea
                  label="Description"
                  value={formData.description}
                  onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
                  placeholder="Tell us about yourself..."
                  rows={4}
                  maxLength={200}
                  helpText="Brief description of your background"
                />

                <Checkbox
                  label="I agree to the terms and conditions"
                  checked={formData.agreed}
                  onChange={(checked) => setFormData(prev => ({ ...prev, agreed: checked }))}
                  helpText="Please read our terms before proceeding"
                />

                <FormField label="Custom Field Example">
                  <div className="flex space-x-2">
                    <Button size="sm" variant="secondary">Option 1</Button>
                    <Button size="sm" variant="secondary">Option 2</Button>
                    <Button size="sm" variant="secondary">Option 3</Button>
                  </div>
                </FormField>
              </Stack>
            </GridItem>
          </Grid>
          
          <div className="mt-6 flex justify-end space-x-2">
            <Button variant="secondary">Reset</Button>
            <Button 
              variant="primary" 
              onClick={() => setIsModalOpen(true)}
              disabled={!formData.name || !formData.email || !formData.agreed}
            >
              Submit Form
            </Button>
          </div>
        </Card>

        {/* Data Table Section */}
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Data Table</h2>
          <DataTable
            data={sampleData}
            columns={tableColumns}
            loading={loading}
            pagination={{
              page: currentPage,
              limit: pageSize,
              total: sampleData.length,
              onPageChange: setCurrentPage,
              onLimitChange: setPageSize,
            }}
            sorting={{
              column: sortColumn,
              direction: sortDirection,
              onSort: handleSort,
            }}
            onExport={() => info('Export', 'Export functionality would be implemented here')}
            onRowClick={(row) => info('Row Clicked', `Clicked on ${row.name}`)}
            emptyMessage="No users found"
          />
        </Card>

        {/* Layout Components Section */}
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Layout Components</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-medium mb-4">Grid Layout</h3>
              <Grid cols={4} gap="md" responsive={{ sm: 1, md: 2, lg: 4 }}>
                <GridItem>
                  <Card padding="sm" className="bg-blue-50 text-center">
                    <p className="text-sm">Grid Item 1</p>
                  </Card>
                </GridItem>
                <GridItem span={2}>
                  <Card padding="sm" className="bg-green-50 text-center">
                    <p className="text-sm">Grid Item 2 (spans 2)</p>
                  </Card>
                </GridItem>
                <GridItem>
                  <Card padding="sm" className="bg-yellow-50 text-center">
                    <p className="text-sm">Grid Item 3</p>
                  </Card>
                </GridItem>
              </Grid>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Stack Layout</h3>
              <Stack direction="horizontal" spacing="md" align="center" justify="between">
                <div>
                  <h4 className="font-medium">Horizontal Stack</h4>
                  <p className="text-sm text-gray-600">Items arranged horizontally</p>
                </div>
                <Stack direction="horizontal" spacing="sm">
                  <Button size="sm" variant="secondary">Cancel</Button>
                  <Button size="sm" variant="primary">Save</Button>
                </Stack>
              </Stack>
            </div>
          </div>
        </Card>

        {/* Interactive Examples Section */}
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Interactive Examples</h2>
          <Grid cols={3} gap="md" responsive={{ sm: 1, md: 2, lg: 3 }}>
            <GridItem>
              <Card padding="md" className="text-center">
                <h3 className="font-medium mb-2">Loading States</h3>
                <Button 
                  onClick={() => {
                    setLoading(true);
                    setTimeout(() => setLoading(false), 3000);
                  }}
                  disabled={loading}
                >
                  {loading ? 'Loading...' : 'Start Loading'}
                </Button>
                {loading && (
                  <div className="mt-4">
                    <LoadingSpinner size="md" text="Processing..." />
                  </div>
                )}
              </Card>
            </GridItem>
            
            <GridItem>
              <Card padding="md" className="text-center">
                <h3 className="font-medium mb-2">Modal Dialog</h3>
                <Button onClick={() => setIsModalOpen(true)}>
                  Open Modal
                </Button>
              </Card>
            </GridItem>
            
            <GridItem>
              <Card padding="md" className="text-center">
                <h3 className="font-medium mb-2">Toast Notifications</h3>
                <Button onClick={showToastExamples}>
                  Show Toasts
                </Button>
              </Card>
            </GridItem>
          </Grid>
        </Card>

        {/* Card Variations Section */}
        <Card>
          <h2 className="text-2xl font-semibold mb-6">Card Variations</h2>
          <Grid cols={3} gap="md" responsive={{ sm: 1, md: 2, lg: 3 }}>
            <GridItem>
              <Card padding="sm" shadow="sm">
                <h3 className="font-medium">Small Card</h3>
                <p className="text-sm text-gray-600 mt-1">Small padding, small shadow</p>
              </Card>
            </GridItem>
            <GridItem>
              <Card padding="md" shadow="md" hover>
                <h3 className="font-medium">Hover Card</h3>
                <p className="text-sm text-gray-600 mt-1">Hover for effect</p>
              </Card>
            </GridItem>
            <GridItem>
              <Card padding="lg" shadow="lg" border={false} className="bg-gradient-to-r from-blue-50 to-purple-50">
                <h3 className="font-medium">Custom Card</h3>
                <p className="text-sm text-gray-600 mt-1">Large padding, custom styling</p>
              </Card>
            </GridItem>
          </Grid>
        </Card>
      </div>

      {/* Modal Example */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Confirm Submission"
        size="md"
      >
        <div className="space-y-4">
          <p>Are you sure you want to submit this form with the following information?</p>
          
          <div className="bg-gray-50 p-4 rounded-md space-y-2">
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Role:</strong> {selectOptions.find(opt => opt.value === formData.role)?.label || 'Not selected'}</p>
            <p><strong>Description:</strong> {formData.description || 'None provided'}</p>
          </div>

          <Stack direction="horizontal" spacing="sm" justify="end">
            <Button 
              variant="secondary" 
              onClick={() => setIsModalOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleFormSubmit}
              loading={loading}
            >
              Confirm Submit
            </Button>
          </Stack>
        </div>
      </Modal>
    </Container>
  );
}