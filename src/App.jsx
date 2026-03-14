import { useEffect } from 'react';
import { initExperience } from './experience/initExperience.js';

export default function App() {
  useEffect(() => {
    const cleanup = initExperience();
    return cleanup;
  }, []);

  return null;
}

