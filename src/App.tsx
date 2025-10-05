import { motion } from 'framer-motion';
import DemoPage from './components/DemoPage';

function App() {
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-600"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <DemoPage />
    </motion.div>
  );
}

export default App;

