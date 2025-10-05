import { useState, useMemo } from 'react';
import { InputField } from './InputField';
import { DataTable } from './DataTable';
import type { Column } from './DataTable';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
}

const sampleData: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'Developer',
    status: 'active',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'Designer',
    status: 'inactive',
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    role: 'Manager',
    status: 'active',
  },
  {
    id: '4',
    name: 'Diana Prince',
    email: 'diana@example.com',
    role: 'Developer',
    status: 'active',
  },
  {
    id: '5',
    name: 'Eve Wilson',
    email: 'eve@example.com',
    role: 'Designer',
    status: 'inactive',
  },
  {
    id: '6',
    name: 'Frank Miller',
    email: 'frank@example.com',
    role: 'Manager',
    status: 'active',
  },
  {
    id: '7',
    name: 'Grace Lee',
    email: 'grace@example.com',
    role: 'Developer',
    status: 'active',
  },
  {
    id: '8',
    name: 'Henry Davis',
    email: 'henry@example.com',
    role: 'Designer',
    status: 'inactive',
  },
];

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'email', title: 'Email', sortable: true },
  { key: 'role', title: 'Role', sortable: true },
  {
    key: 'status',
    title: 'Status',
    sortable: true,
    render: (value: string) => (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          value === 'active'
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
            : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
        }`}
      >
        {value}
      </span>
    ),
  },
];

const DemoPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const filteredData = useMemo(() => {
    if (!searchTerm) return sampleData;
    return sampleData.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm]);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setLoading(true);
    // Simulate loading delay
    setTimeout(() => setLoading(false), 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Uzence Design Studio - Component Demo
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Search Users
          </h2>
          <div className="max-w-md">
            <InputField
              label="Search"
              placeholder="Search by name, email, or role..."
              value={searchTerm}
              onChange={handleSearchChange}
              clearable
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Users Table
          </h2>
          <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            Found {filteredData.length} user
            {filteredData.length !== 1 ? 's' : ''}
            {searchTerm && ` for "${searchTerm}"`}
          </div>
          <DataTable
            data={filteredData}
            columns={columns}
            selectable={true}
            multiple={true}
            onRowSelect={setSelectedUsers}
            loading={loading}
            emptyText="No users found matching your search."
            variant="outlined"
            size="medium"
          />
        </div>

        {selectedUsers.length > 0 && (
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-blue-800 dark:text-blue-200">
              Selected {selectedUsers.length} user
              {selectedUsers.length !== 1 ? 's' : ''}:{' '}
              {selectedUsers.map((u) => u.name).join(', ')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoPage;
