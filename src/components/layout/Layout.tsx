import { Outlet, useLocation } from 'react-router-dom'
import { Navigation } from '@/components/navigation/Navigation'
import { Footer } from '@/components/layout/Footer'
import { ChatbotWidget } from '@/components/common/ChatbotWidget'

export function Layout() {
  const location = useLocation()
  const isAdminChat = location.pathname === '/admin/chat'
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {!isAdminChat && <ChatbotWidget />}
    </div>
  )
}
