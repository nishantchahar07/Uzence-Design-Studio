# Uzence Design Studio

A modern React + TypeScript component library built with Vite, featuring reusable UI components with full accessibility support, dark mode, and comprehensive testing.

## 🚀 Quick Start

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd uzence-design-studio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the built project
- `npm run lint` - Run ESLint for code quality
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for deployment

## 🧩 Components

### InputField

A versatile input component with the following features:

- **Variants**: `filled`, `outlined`, `ghost`
- **Sizes**: `small`, `medium`, `large`
- **States**: Default, disabled, invalid with error messages
- **Types**: Text, password (with toggle), email, etc.
- **Features**: Clearable input, password visibility toggle
- **Accessibility**: Full ARIA support, keyboard navigation

**Usage:**
```tsx
import { InputField } from './components/InputField';

<InputField
  label="Email"
  type="email"
  placeholder="Enter your email"
  required
  clearable
/>
```

### DataTable

A powerful, generic table component with advanced features:

- **Generic TypeScript Support**: Works with any data type
- **Sorting**: Click column headers to sort (ascending/descending/none)
- **Selection**: Single or multiple row selection with checkboxes/radio buttons
- **Loading States**: Skeleton loading animation
- **Empty States**: Customizable empty message
- **Variants**: `outlined`, `filled`, `ghost`
- **Sizes**: `small`, `medium`, `large`
- **Custom Rendering**: Column-specific render functions
- **Accessibility**: Full ARIA roles, keyboard navigation

**Usage:**
```tsx
import { DataTable, type Column } from './components/DataTable';

interface User {
  id: string;
  name: string;
  email: string;
}

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'email', title: 'Email', sortable: true },
];

const data: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
];

<DataTable
  data={data}
  columns={columns}
  selectable={true}
  multiple={true}
  onRowSelect={(selectedRows) => console.log(selectedRows)}
  loading={false}
  emptyText="No data available"
/>
```

## 🎨 Styling

This project uses:
- **Tailwind CSS** for utility-first styling
- **Dark Mode Support** with `prefers-color-scheme`
- **Responsive Design** with mobile-first approach
- **Custom CSS Variables** for theming

## 🧪 Testing

Components are thoroughly tested using:
- **Vitest** for unit testing
- **Testing Library** for component testing
- **Storybook** for visual testing and documentation

Run tests with:
```bash
npm test
```

## 📚 Storybook

Explore component variants and usage examples in Storybook:

```bash
npm run storybook
```

Visit [http://localhost:6006](http://localhost:6006) to browse stories.

## 🛠️ Tech Stack

- **React 19** - Modern React with concurrent features
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint + Prettier** - Code quality and formatting
- **Storybook** - Component development and documentation
- **Vitest** - Fast unit testing framework

## 📁 Project Structure

```
src/
├── components/
│   ├── InputField/
│   │   ├── InputField.tsx
│   │   ├── InputField.test.tsx
│   │   └── index.ts
│   └── DataTable/
│       ├── DataTable.tsx
│       ├── DataTable.test.tsx
│       └── index.ts
├── stories/
│   ├── InputField.stories.tsx
│   └── DataTable.stories.tsx
├── utils/
│   └── cn.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

## 📸 Screenshots

### Demo Page
![Demo Page](screenshots/demo-page.png)

*Interactive demo showing InputField search functionality with DataTable filtering and selection.*

### InputField Variants
![InputField Variants](screenshots/inputfield-variants.png)

*Various InputField states, sizes, and types.*

### DataTable Features
![DataTable Sorting](screenshots/datatable-sorting.gif)

*DataTable with sorting, selection, and loading states.*

### Storybook
![Storybook](screenshots/storybook.png)

*Component documentation and interactive playground.*

*Note: Screenshots and GIFs are placeholders. Replace with actual captured images showing component usage.*
