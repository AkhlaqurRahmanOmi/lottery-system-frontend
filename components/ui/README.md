# UI Component Library

This directory contains the shared UI component library for the Lottery Management System frontend. All components are built with accessibility, responsiveness, and usability in mind.

## Components Overview

### Base Components

#### Button
A versatile button component with multiple variants and states.

```tsx
import { Button } from '@/components/ui';

<Button variant="primary" size="md" onClick={handleClick}>
  Click me
</Button>

<Button variant="danger" loading loadingText="Saving...">
  Save
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'danger' | 'ghost'
- `size`: 'sm' | 'md' | 'lg'
- `loading`: boolean
- `disabled`: boolean
- `aria-label`: string (for accessibility)

#### Input
Form input component with validation states and error handling.

```tsx
import { Input } from '@/components/ui';

<Input
  type="email"
  label="Email Address"
  value={email}
  onChange={setEmail}
  required
  error={errors.email}
/>
```

**Props:**
- `type`: HTML input type
- `label`: string
- `value`: string
- `onChange`: (value: string) => void
- `error`: string (displays error message)
- `required`: boolean
- `disabled`: boolean

#### Modal
Accessible modal dialog with keyboard navigation and focus management.

```tsx
import { Modal } from '@/components/ui';

<Modal
  isOpen={isOpen}
  onClose={handleClose}
  title="Confirm Action"
  size="md"
>
  <p>Are you sure you want to continue?</p>
  <div className="flex justify-end space-x-2 mt-4">
    <Button variant="secondary" onClick={handleClose}>Cancel</Button>
    <Button variant="primary" onClick={handleConfirm}>Confirm</Button>
  </div>
</Modal>
```

**Props:**
- `isOpen`: boolean
- `onClose`: () => void
- `title`: string (optional)
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `closeOnOverlayClick`: boolean (default: true)
- `showCloseButton`: boolean (default: true)

#### Card
Container component for grouping related content.

```tsx
import { Card } from '@/components/ui';

<Card padding="lg" shadow="md" hover>
  <h3>Card Title</h3>
  <p>Card content goes here...</p>
</Card>
```

**Props:**
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `shadow`: 'none' | 'sm' | 'md' | 'lg'
- `border`: boolean (default: true)
- `hover`: boolean (adds hover effect)

#### LoadingSpinner
Loading indicator with customizable size and text.

```tsx
import { LoadingSpinner } from '@/components/ui';

<LoadingSpinner size="lg" text="Loading data..." />
```

**Props:**
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `color`: 'primary' | 'secondary' | 'white'
- `text`: string (optional loading text)

### Form Components

#### Select
Dropdown select component with validation.

```tsx
import { Select } from '@/components/forms';

<Select
  label="Category"
  value={category}
  onChange={setCategory}
  options={[
    { value: 'streaming', label: 'Streaming Service' },
    { value: 'gift_card', label: 'Gift Card' },
  ]}
  required
/>
```

#### Textarea
Multi-line text input with character counting.

```tsx
import { Textarea } from '@/components/forms';

<Textarea
  label="Description"
  value={description}
  onChange={setDescription}
  rows={4}
  maxLength={500}
  helpText="Describe your experience with the product"
/>
```

#### Checkbox
Checkbox input with label and help text.

```tsx
import { Checkbox } from '@/components/forms';

<Checkbox
  label="I agree to the terms and conditions"
  checked={agreed}
  onChange={setAgreed}
  helpText="Please read our terms before agreeing"
/>
```

#### FormField
Wrapper component for consistent form field styling.

```tsx
import { FormField } from '@/components/forms';

<FormField label="Custom Field" error={error} required>
  <CustomInput />
</FormField>
```

### Data Display Components

#### DataTable
Comprehensive table component with sorting, filtering, and pagination.

```tsx
import { DataTable } from '@/components/ui';

const columns = [
  { key: 'name', label: 'Name', sortable: true, filterable: true },
  { key: 'email', label: 'Email', filterable: true },
  { 
    key: 'status', 
    label: 'Status',
    render: (value) => (
      <span className={`badge ${value === 'active' ? 'badge-success' : 'badge-danger'}`}>
        {value}
      </span>
    )
  },
];

<DataTable
  data={users}
  columns={columns}
  loading={loading}
  pagination={{
    page: currentPage,
    limit: pageSize,
    total: totalUsers,
    onPageChange: setCurrentPage,
    onLimitChange: setPageSize,
  }}
  sorting={{
    column: sortColumn,
    direction: sortDirection,
    onSort: handleSort,
  }}
  onExport={handleExport}
  onRowClick={handleRowClick}
/>
```

### Layout Components

#### Container
Responsive container with max-width constraints.

```tsx
import { Container } from '@/components/layout';

<Container size="lg" padding>
  <h1>Page Content</h1>
</Container>
```

#### Grid
CSS Grid layout component with responsive breakpoints.

```tsx
import { Grid, GridItem } from '@/components/layout';

<Grid cols={3} gap="md" responsive={{ sm: 1, md: 2, lg: 3 }}>
  <GridItem>Item 1</GridItem>
  <GridItem span={2}>Item 2 (spans 2 columns)</GridItem>
  <GridItem>Item 3</GridItem>
</Grid>
```

#### Stack
Flexbox layout for vertical or horizontal stacking.

```tsx
import { Stack } from '@/components/layout';

<Stack direction="horizontal" spacing="md" align="center">
  <Button>Cancel</Button>
  <Button variant="primary">Save</Button>
</Stack>
```

### Toast Notifications

```tsx
import { useToast } from '@/components/ui';

function MyComponent() {
  const { success, error, warning, info } = useToast();

  const handleSuccess = () => {
    success('Success!', 'Operation completed successfully');
  };

  const handleError = () => {
    error('Error!', 'Something went wrong');
  };

  return (
    <div>
      <Button onClick={handleSuccess}>Show Success</Button>
      <Button onClick={handleError}>Show Error</Button>
    </div>
  );
}

// Wrap your app with ToastProvider
import { ToastProvider } from '@/components/ui';

function App() {
  return (
    <ToastProvider>
      <MyComponent />
    </ToastProvider>
  );
}
```

## Accessibility Features

All components include comprehensive accessibility features:

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Proper tab order and focus management
- Escape key support for modals and dropdowns

### Screen Reader Support
- Semantic HTML elements
- Proper ARIA labels and descriptions
- Live regions for dynamic content updates
- Role attributes where appropriate

### Visual Accessibility
- High contrast color schemes
- Focus indicators
- Proper color contrast ratios
- Scalable text and UI elements

### Form Accessibility
- Associated labels and error messages
- Required field indicators
- Field validation feedback
- Help text associations

## Responsive Design

All components are built with mobile-first responsive design:

### Breakpoints
- `sm`: 640px and up
- `md`: 768px and up  
- `lg`: 1024px and up
- `xl`: 1280px and up

### Touch-Friendly
- Minimum 44px touch targets
- Appropriate spacing for touch interfaces
- Swipe and gesture support where applicable

## Styling

Components use Tailwind CSS for styling with:

### Design Tokens
- Consistent spacing scale
- Typography scale
- Color palette
- Shadow and border radius scales

### Customization
Components accept `className` props for custom styling:

```tsx
<Button className="w-full bg-custom-color">
  Custom Styled Button
</Button>
```

## Testing

All components include comprehensive test coverage:

- Unit tests for component behavior
- Accessibility tests
- Integration tests for complex interactions
- Visual regression tests (when applicable)

Run tests with:
```bash
npm test -- __tests__/ui-components.test.tsx
```

## Performance

Components are optimized for performance:

### Code Splitting
- Components can be imported individually
- Tree-shaking support for unused components

### Memoization
- React.memo for expensive components
- useMemo and useCallback for expensive computations

### Bundle Size
- Minimal dependencies
- Optimized for tree-shaking
- Lazy loading for heavy components

## Browser Support

Components support all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

When adding new components:

1. Follow the existing patterns and conventions
2. Include comprehensive TypeScript types
3. Add accessibility features
4. Write tests for all functionality
5. Update this documentation
6. Ensure responsive design
7. Follow the design system guidelines

## Examples

See the `examples/` directory for complete usage examples of all components in various scenarios.