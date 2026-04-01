// jest.setup.js
import '@testing-library/react-native/extend-expect';

// Mock timers
jest.useFakeTimers();

// Clean up after each test
afterEach(() => {
  jest.clearAllTimers();
  jest.clearAllMocks();
});

// Add any global mocks here
global.fetch = jest.fn();

// Suppress console errors during tests
const originalError = console.error;
console.error = (...args) => {
  if (args[0]?.includes?.('Warning:')) return;
  originalError(...args);
};
