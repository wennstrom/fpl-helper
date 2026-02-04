import { getBootstrapData, getEntry } from '@/api/fpl';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const data = getBootstrapData();
  const entry = getEntry({ data: { teamId: 1951907 } });
  
  return <div className="min-h-screen"></div>;
}
