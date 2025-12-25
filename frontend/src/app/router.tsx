import { createBrowserRouter } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Chat from './pages/Chat'
import Config from './pages/Config'
import Health from './pages/Health'
import { AgentLab } from './pages/AgentLab'
import { PromptKit } from './pages/PromptKit'
import ManifestChat from './pages/ManifestChat'
import ManifestShowcase from './pages/ManifestShowcase'
import ManifestStats from './pages/ManifestStats'
import AssistantDemo from './pages/AssistantDemo'

// Documentation Imports
import DocsOverview from './pages/docs/Overview'
import FrontendDeepDive from './pages/docs/FrontendDeepDive'
import BackendOverview from './pages/docs/backend/BackendOverview'
import AgentsOverview from './pages/docs/backend/AgentsOverview'
import BaseAgentDeepDive from './pages/docs/backend/BaseAgentDeepDive'
import AIConfig from './pages/docs/backend/AIConfig'
import HealthDocs from './pages/docs/backend/HealthService'
import TypeSafetyDocs from './pages/docs/backend/TypeSafety'

import Layout from './components/layout/Layout'

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  // Dashboard layout pages
  // Note: All pages wrapped in Layout to ensure Sidebar persistence
  {
    element: <Layout />,
    children: [
      { path: '/promptkit', element: <PromptKit /> },
      { path: '/manifest-chat', element: <ManifestChat /> },
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/chat', element: <Chat /> },
      { path: '/config', element: <Config /> },
      { path: '/health', element: <Health /> },
      { path: '/assistant-demo', element: <AssistantDemo /> },
      { path: '/agent-lab', element: <AgentLab /> },
      { path: '/manifest-showcase', element: <ManifestShowcase /> },
      { path: '/manifest-stats', element: <ManifestStats /> },

      // Documentation Routes
      { path: '/docs', element: <DocsOverview /> },
      { path: '/docs/frontend', element: <FrontendDeepDive /> },
      { path: '/docs/backend', element: <BackendOverview /> },
      { path: '/docs/backend/agents', element: <AgentsOverview /> },
      { path: '/docs/backend/base-agent', element: <BaseAgentDeepDive /> },
      { path: '/docs/backend/ai', element: <AIConfig /> },
      { path: '/docs/backend/health', element: <HealthDocs /> },
      { path: '/docs/backend/type-safety', element: <TypeSafetyDocs /> },
    ]
  }
])

export default router
