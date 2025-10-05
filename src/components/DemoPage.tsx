import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InputField } from './InputField';
import { DataTable } from './DataTable';
import type { Column } from './DataTable';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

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
            ? 'bg-gradient-to-r from-green-500/20 to-green-600/20 text-green-900 dark:text-green-100'
            : 'bg-gradient-to-r from-gray-500/20 to-gray-600/20 text-gray-900 dark:text-gray-100'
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
    <motion.div
      className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h1
          className="text-3xl font-bold text-gray-900 dark:text-white mb-8 bg-gradient-to-r from-indigo-500 to-pink-400 bg-clip-text text-transparent text-center"
          variants={itemVariants}
        >
          Uzence Design Studio - Component Demo
        </motion.h1>

        <motion.div
          className="bg-white/10 dark:bg-white/10 backdrop-blur-md rounded-lg shadow-lg p-6 mb-8 hover:shadow-xl transition-shadow duration-300 flex flex-col items-center"
          variants={itemVariants}
        >
          <motion.h2
            className="text-xl font-semibold bg-gradient-to-r from-indigo-500 to-pink-400 bg-clip-text text-transparent mb-4 text-center"
            variants={itemVariants}
          >
            Search Users
          </motion.h2>
          <motion.div
            className="max-w-md w-full"
            variants={itemVariants}
          >
            <InputField
              label="Search"
              placeholder="Search by name, email, or role..."
              value={searchTerm}
              onChange={handleSearchChange}
              clearable
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="bg-white/10 dark:bg-white/10 backdrop-blur-md rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 flex flex-col items-center"
          variants={itemVariants}
        >
          <motion.h2
            className="text-xl font-semibold bg-gradient-to-r from-indigo-500 to-pink-400 bg-clip-text text-transparent mb-4 text-center"
            variants={itemVariants}
          >
            Users Table
          </motion.h2>
          <motion.div
            className="mb-4 text-sm text-gray-600 dark:text-gray-400 text-center"
            variants={itemVariants}
          >
            Found {filteredData.length} user
            {filteredData.length !== 1 ? 's' : ''}
            {searchTerm && ` for "${searchTerm}"`}
          </motion.div>
          <motion.div variants={itemVariants} className="max-w-4xl w-full">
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
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {selectedUsers.length > 0 && (
            <motion.div
              className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mx-auto max-w-md text-center"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-blue-800 dark:text-blue-200">
                Selected {selectedUsers.length} user
                {selectedUsers.length !== 1 ? 's' : ''}:{' '}
                {selectedUsers.map((u) => u.name).join(', ')}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default DemoPage;
