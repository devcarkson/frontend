import { useState, useEffect, useRef, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  MessageSquare, Send, Loader2, Bot, User, Headphones, AlertCircle, 
  X, Minimize, Maximize, Bell, Search, Paperclip
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { endpoints } from '../services/api';
import type { ConversationListItem, ConversationDetail, ConversationStatus, MessageRole, ChatMessage, MessageAttachment } from '../services/types';

const POLLING_INTERVAL = 2000;

interface AdminChatState {
  selectedConversation: ConversationDetail | null;
  conversations: ConversationListItem[];
  filter: 'all' | 'pending' | 'active' | 'closed';
  searchQuery: string;
  isSidebarCollapsed: boolean;
  inputValue: string;
  selectedFiles: File[];
  isSending: boolean;
  error: string | null;
  showCloseModal: boolean;
}

function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function getStatusLabel(status: ConversationStatus): string {
  switch (status) {
    case 'waiting_human':
      return 'Waiting';
    case 'human_active':
      return 'Active';
    case 'closed':
      return 'Closed';
    case 'archived':
      return 'Archived';
    default:
      return 'AI Active';
  }
}

function getStatusColor(status: ConversationStatus): string {
  switch (status) {
    case 'waiting_human':
      return 'bg-carkson-orange/20 text-carkson-orange border-carkson-orange/30';
    case 'human_active':
      return 'bg-carkson-mint/20 text-carkson-mint border-carkson-mint/30';
    case 'closed':
      return 'bg-slate-100 text-slate-500 border-slate-200';
    case 'archived':
      return 'bg-slate-100 text-slate-400 border-slate-200';
    default:
      return 'bg-blue-100 text-blue-700 border-blue-200';
  }
}

function getRoleIcon(role: MessageRole) {
  switch (role) {
    case 'assistant':
      return <Bot className="w-4 h-4 text-carkson-orange" aria-hidden="true" />;
    case 'human_agent':
      return <Headphones className="w-4 h-4 text-carkson-mint" aria-hidden="true" />;
    case 'system':
      return <AlertCircle className="w-4 h-4 text-slate-400" aria-hidden="true" />;
    default:
      return <User className="w-4 h-4 text-slate-400" aria-hidden="true" />;
  }
}

function getRoleLabel(role: MessageRole): string {
  switch (role) {
    case 'assistant':
      return 'AI Assistant';
    case 'human_agent':
      return 'Support Agent';
    case 'system':
      return 'System';
    default:
      return 'Visitor';
  }
}

function MessageBubble({ message, isLast }: { message: ChatMessage; isLast: boolean }) {
  const isVisitor = message.role === 'user';
  const isSystem = message.role === 'system';
  const isAgent = message.role === 'human_agent';

  const bubbleClass = isVisitor
    ? 'bg-carkson-navy text-white rounded-2xl rounded-br-md'
    : isSystem
    ? 'bg-slate-100 text-slate-600 rounded-2xl rounded-bl-md border border-slate-200'
    : isAgent
    ? 'bg-carkson-mint/10 text-carkson-navy rounded-2xl rounded-bl-md border border-carkson-mint/30'
    : 'bg-white text-carkson-body-text rounded-2xl rounded-bl-md shadow-sm border border-slate-100';

  const isImage = (att: MessageAttachment) => att.is_image || att.mime_type.startsWith('image/');

  return (
    <div
      className={`flex gap-3 ${isVisitor ? 'flex-row-reverse' : ''} ${isLast ? 'pb-4' : 'pb-2'}`}
      role="article"
      aria-label={`${getRoleLabel(message.role)} message`}
    >
      {!isVisitor && !isSystem && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium" style={{ backgroundColor: isAgent ? '#61C9A8' : '#ED9B40', color: 'white' }}>
          {getRoleIcon(message.role)}
        </div>
      )}
      <div className={`max-w-[80%] ${isVisitor ? 'text-right' : ''}`}>
        {!isVisitor && !isSystem && (
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-carkson-navy">{getRoleLabel(message.role)}</span>
            <span className="text-xs text-slate-400">{formatTime(message.created_at)}</span>
          </div>
        )}
        <div className={`inline-block px-4 py-2.5 ${bubbleClass}`}>
          {isVisitor ? (
            <p className="whitespace-pre-wrap break-words">{message.content}</p>
          ) : (
            <div className="prose prose-sm max-w-none break-words text-carkson-body-text">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          )}
          {message.attachments && message.attachments.length > 0 && (
            <div className="mt-2 space-y-2">
              {message.attachments.map((attachment: MessageAttachment) => {
                const isImg = isImage(attachment);
                const fileUrl = attachment.file_url;
                if (!fileUrl) return null;
                
                return (
                  <a
                    key={attachment.id}
                    href={fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={isImg ? 'block max-w-xs' : 'flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors max-w-xs'}
                  >
                    {isImg ? (
                      <img
                        src={fileUrl}
                        alt={attachment.filename}
                        className="rounded-lg max-h-48 w-auto object-contain shadow-sm border border-slate-200"
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#ED9B40', color: 'white' }}>
                          {attachment.mime_type.startsWith('image/') ? (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 002-2H6a2 2 0 002 2v12a2 2 0 002 2z" /></svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-carkson-navy truncate">{attachment.filename}</p>
                          <p className="text-xs text-slate-500">{(attachment.file_size / 1024).toFixed(1)} KB</p>
                        </div>
                      </>
                    )}
                  </a>
                );
              })}
            </div>
          )}
        </div>
        {isSystem && (
          <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
            <span>{formatTime(message.created_at)}</span>
          </div>
        )}
        {isVisitor && (
          <div className="flex items-center gap-1 mt-1 justify-end text-xs text-slate-400">
            <span>{formatTime(message.created_at)}</span>
          </div>
        )}
      </div>
      {isVisitor && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium bg-slate-200 text-slate-600">
          <User className="w-4 h-4" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

function ConversationListItem({ 
  conversation, 
  isSelected, 
  onClick,
  unreadCount 
}: { 
  conversation: ConversationListItem; 
  isSelected: boolean;
  onClick: () => void;
  unreadCount?: number;
}) {
  const statusColor = getStatusColor(conversation.status);
  const lastMsg = conversation.last_message;
  
  return (
    <button
      onClick={onClick}
      className={`w-full p-3 rounded-lg text-left transition-all duration-200 flex items-start gap-3 ${
        isSelected 
          ? 'bg-carkson-navy/5 border-l-2 border-carkson-orange' 
          : 'hover:bg-slate-50'
      }`}
      style={{ borderColor: isSelected ? '#ED9B40' : 'transparent' }}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="font-medium text-carkson-navy truncate">
              {conversation.session_id.slice(0, 20)}...
            </span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColor} flex-shrink-0`}>
              {getStatusLabel(conversation.status)}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-1">
          <p className="text-sm text-slate-500 truncate flex-1">
            {lastMsg?.content ? lastMsg.content.slice(0, 60) : 'No messages yet'}
          </p>
          <span className="text-xs text-slate-400 flex-shrink-0 ml-2">
            {formatDate(conversation.updated_at)}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
          {conversation.visitor_ip && (
            <span className="font-mono">{conversation.visitor_ip}</span>
          )}
          {conversation.messages_count > 0 && (
            <span>{conversation.messages_count} messages</span>
          )}
        </div>
      </div>
      {unreadCount && unreadCount > 0 && (
        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-carkson-orange text-white text-xs font-bold flex items-center justify-center">
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </button>
  );
}

export function AdminChat() {
  const [state, setState] = useState<AdminChatState>({
    selectedConversation: null,
    conversations: [],
    filter: 'pending',
    searchQuery: '',
    isSidebarCollapsed: false,
    inputValue: '',
    selectedFiles: [] as File[],
    isSending: false,
    error: null,
    showCloseModal: false,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  // Handle Django session auth from query parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const djangoSession = urlParams.get('django_session');
    
    if (djangoSession) {
      // Clean up URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
      
      // Exchange session for JWT tokens
      endpoints.auth.djangoSessionAuth(djangoSession).then(response => {
        const { access, refresh } = response.data;
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
      }).catch(() => {
        // Silently fail - user can still log in manually
        console.warn('Django session auth failed');
      });
    }
  }, []);

  // Fetch ALL conversations (not filter-specific) so selected conversation stays visible
  const { data: conversationsData } = useQuery({
    queryKey: ['admin', 'chatbot', 'conversations', 'all'],
    queryFn: async () => {
      const response = await endpoints.chatbot.admin.conversations.list();
      return response.data.results || response.data;
    },
    refetchInterval: POLLING_INTERVAL,
    staleTime: 1000,
  });

  // Update local conversations when data changes
  useEffect(() => {
    if (conversationsData) {
      setState(prev => ({ ...prev, conversations: conversationsData }));
    }
  }, [conversationsData]);

  // Poll selected conversation for new messages
  const { data: polledConversation } = useQuery({
    queryKey: ['admin', 'chatbot', 'conversation', state.selectedConversation?.id],
    queryFn: () => endpoints.chatbot.admin.conversations.detail(state.selectedConversation!.id),
    enabled: !!state.selectedConversation && (state.selectedConversation.status === 'waiting_human' || state.selectedConversation.status === 'human_active'),
    refetchInterval: POLLING_INTERVAL,
  });

  // Update selected conversation when polled data changes
  useEffect(() => {
    if (polledConversation?.data && state.selectedConversation) {
      const newMessages = polledConversation.data.messages;
      const oldMessages = state.selectedConversation.messages;
      
      if (newMessages.length !== oldMessages.length || polledConversation.data.status !== state.selectedConversation.status) {
        setState(prev => ({
          ...prev,
          selectedConversation: prev.selectedConversation ? {
            ...prev.selectedConversation,
            messages: newMessages,
            status: polledConversation.data.status,
          } : null,
        }));
      }
    }
  }, [polledConversation, state.selectedConversation]);

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [state.selectedConversation?.messages, scrollToBottom]);

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: ({ conversationId, message, attachments }: { conversationId: string; message: string; attachments?: File[] }) =>
      endpoints.chatbot.admin.conversations.reply(conversationId, message, attachments),
    onMutate: async ({ conversationId, message }) => {
      await queryClient.cancelQueries({ queryKey: ['admin', 'chatbot', 'conversation', conversationId] });
      const previousConversation = queryClient.getQueryData(['admin', 'chatbot', 'conversation', conversationId]);

      const tempMessage: ChatMessage = {
        id: `temp_${Date.now()}`,
        role: 'human_agent',
        content: message,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      queryClient.setQueryData(['admin', 'chatbot', 'conversation', conversationId], (old: ConversationDetail | undefined) => {
        if (!old || !Array.isArray(old.messages)) return old;
        return { ...old, messages: [...old.messages, tempMessage] };
      });

      return { previousConversation };
    },
    onSuccess: (response, { conversationId }) => {
      queryClient.setQueryData(['admin', 'chatbot', 'conversation', conversationId], (old: ConversationDetail | undefined) => {
        if (!old || !Array.isArray(old.messages)) return old;
        return {
          ...old,
          messages: old.messages.filter(m => !String(m.id).startsWith('temp_')).concat(response.data.agent_message),
        };
      });
      setState(prev => ({ ...prev, isSending: false, inputValue: '', selectedFiles: [] }));
      // Invalidate conversations list to reflect status change (waiting_human -> human_active)
      queryClient.invalidateQueries({ queryKey: ['admin', 'chatbot', 'conversations'] });
    },
    onError: (error: any, __, context) => {
      if (context?.previousConversation) {
        queryClient.setQueryData(['admin', 'chatbot', 'conversation', state.selectedConversation!.id], context.previousConversation);
      }
      const errorMessage = error?.response?.data?.detail || error?.response?.data?.message || error?.message || 'Failed to send message';
      setState(prev => ({ ...prev, isSending: false, error: errorMessage }));
      console.error('Send message error:', error);
    },
  });

  // Close conversation mutation
  const closeConversationMutation = useMutation({
    mutationFn: (conversationId: string) => endpoints.chatbot.admin.conversations.close(conversationId),
    onSuccess: () => {
      if (state.selectedConversation) {
        setState(prev => ({
          ...prev,
          selectedConversation: prev.selectedConversation ? {
            ...prev.selectedConversation,
            status: 'closed',
            closed_at: new Date().toISOString(),
          } : null,
        }));
      }
      queryClient.invalidateQueries({ queryKey: ['admin', 'chatbot', 'conversations'] });
    },
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!state.inputValue.trim() && state.selectedFiles.length === 0) || !state.selectedConversation || state.isSending) return;

    // Check if authenticated
    const accessToken = localStorage.getItem('access_token');
    if (!accessToken) {
      setState(prev => ({ 
        ...prev, 
        isSending: false, 
        error: 'Not authenticated. Please log in via Django admin first.' 
      }));
      return;
    }

    setState(prev => ({ ...prev, isSending: true }));
    sendMessageMutation.mutate({
      conversationId: state.selectedConversation.id,
      message: state.inputValue.trim(),
      attachments: state.selectedFiles,
    });
  };

  const handleSelectConversation = (conversation: ConversationListItem) => {
    // Fetch full conversation detail using admin endpoint
    endpoints.chatbot.admin.conversations.detail(conversation.id).then(response => {
      setState(prev => ({ 
        ...prev, 
        selectedConversation: response.data,
        error: null,
        isSidebarCollapsed: true,
      }));
    }).catch(() => {
      setState(prev => ({ ...prev, error: 'Failed to load conversation' }));
    });
  };

  const handleCloseConversation = () => {
    if (!state.selectedConversation) return;
    setState(prev => ({ ...prev, showCloseModal: true }));
  };

  const confirmCloseConversation = () => {
    if (!state.selectedConversation) return;
    setState(prev => ({ ...prev, showCloseModal: false }));
    closeConversationMutation.mutate(state.selectedConversation.id);
  };

  const handleFilterChange = (filter: AdminChatState['filter']) => {
    setState(prev => ({ ...prev, filter, selectedConversation: null }));
  };

  const filteredConversations = state.conversations.filter(conv => {
    // Filter by status
    if (state.filter === 'pending' && conv.status !== 'waiting_human') return false;
    if (state.filter === 'active' && conv.status !== 'human_active') return false;
    if (state.filter === 'closed' && conv.status !== 'closed' && conv.status !== 'archived') return false;
    
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      const matchesSession = conv.session_id.toLowerCase().includes(query);
      const matchesIp = conv.visitor_ip?.toLowerCase().includes(query) || false;
      const matchesContent = conv.last_message?.content.toLowerCase().includes(query) || false;
      if (!matchesSession && !matchesIp && !matchesContent) return false;
    }
    return true;
  });

  const pendingCount = state.conversations.filter(c => c.status === 'waiting_human').length;
  const activeCount = state.conversations.filter(c => c.status === 'human_active').length;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-96 max-w-full bg-white border-r border-slate-200 transition-all duration-300 flex flex-col ${state.isSidebarCollapsed ? '-translate-x-full lg:translate-x-0' : 'translate-x-0'} lg:relative lg:w-96 lg:max-w-none`}>
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#ED9B40' }}>
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            {!state.isSidebarCollapsed && (
              <div>
                <h2 className="font-semibold text-carkson-navy">Support Chat</h2>
                <p className="text-xs text-slate-500">Agent Dashboard</p>
              </div>
            )}
          </div>
          <button
            onClick={() => setState(prev => ({ ...prev, isSidebarCollapsed: !prev.isSidebarCollapsed }))}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors lg:hidden"
            aria-label={state.isSidebarCollapsed ? 'Open sidebar' : 'Close sidebar'}
          >
            {state.isSidebarCollapsed ? <Maximize className="w-5 h-5" /> : <Minimize className="w-5 h-5" />}
          </button>
        </div>

        {/* Filters */}
        {!state.isSidebarCollapsed && (
          <div className="p-4 border-b border-slate-200 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={state.searchQuery}
                onChange={(e) => setState(prev => ({ ...prev, searchQuery: e.target.value }))}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:border-carkson-orange focus:ring-2 focus:ring-carkson-orange/20 focus:outline-none text-base sm:text-sm"
              />
            </div>
            <div className="flex gap-2" role="tablist" aria-label="Conversation filters">
              {(['all', 'pending', 'active', 'closed'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => handleFilterChange(f)}
                  role="tab"
                  aria-selected={state.filter === f}
                  className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    state.filter === f
                      ? 'bg-carkson-navy text-white'
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                  {f === 'pending' && pendingCount > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-carkson-orange/20 text-carkson-orange">
                      {pendingCount}
                    </span>
                  )}
                  {f === 'active' && activeCount > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-carkson-mint/20 text-carkson-mint">
                      {activeCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto p-3" role="listbox" aria-label="Conversations">
          {state.conversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 py-12">
              <MessageSquare className="w-12 h-12 mb-3 opacity-50" />
              <p className="text-sm">No conversations found</p>
              <p className="text-xs mt-1">Conversations will appear here</p>
            </div>
            ) : (
            <div className="space-y-2" role="list">
              {filteredConversations.map((conv) => (
                <ConversationListItem
                  key={conv.id}
                  conversation={conv}
                  isSelected={state.selectedConversation?.id === conv.id}
                  onClick={() => handleSelectConversation(conv)}
                  unreadCount={0}
                />
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Footer */}
        {!state.isSidebarCollapsed && (
          <div className="p-3 border-t border-slate-200">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Bell className="w-4 h-4" />
              <span>Auto-refresh every {POLLING_INTERVAL / 1000}s</span>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile sidebar overlay - show when sidebar is open on mobile */}
      {!state.isSidebarCollapsed && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setState(prev => ({ ...prev, isSidebarCollapsed: true }))}
          aria-hidden="true"
        />
      )}

      {/* Main Chat Area */}
      <main className={`flex-1 flex flex-col ${state.isSidebarCollapsed ? 'lg:ml-0' : 'lg:ml-96'} min-w-0 overflow-x-hidden`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-slate-200 px-3 sm:px-6 py-3 sm:py-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0">
              <button
                onClick={() => setState(prev => ({ ...prev, isSidebarCollapsed: !prev.isSidebarCollapsed }))}
                className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 flex-shrink-0"
                aria-label="Open sidebar"
              >
                <MessageSquare className="w-6 h-6" />
              </button>
              {!state.selectedConversation ? (
                <div className="min-w-0">
                  <h1 className="text-lg sm:text-xl font-semibold text-carkson-navy">Support Chat</h1>
                  <p className="text-xs sm:text-sm text-slate-500">Select a conversation to start chatting</p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#ED9B40' }}>
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h1 className="font-semibold text-carkson-navy">
                        {state.selectedConversation.session_id.slice(0, 20)}...
                      </h1>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(state.selectedConversation.status)}`}>
                          {getStatusLabel(state.selectedConversation.status)}
                        </span>
                        {state.selectedConversation.visitor_ip && (
                          <span className="text-xs text-slate-400 font-mono">{state.selectedConversation.visitor_ip}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {state.selectedConversation && (
              <div className="flex items-center gap-2">
              </div>
            )}
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6" ref={state.selectedConversation ? undefined : null}>
          {!state.selectedConversation ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6 opacity-20" style={{ backgroundColor: '#ED9B40' }}>
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-lg font-medium text-carkson-navy mb-2">Select a conversation</h2>
              <p className="text-sm">Choose a conversation from the sidebar to view messages and reply</p>
            </div>
          ) : (
            <>
              {state.selectedConversation && (() => {
                const conv = state.selectedConversation;
                return (
                  <div className="max-w-3xl mx-auto space-y-4">
                    {conv.messages.map((message, index) => (
                      <MessageBubble
                        key={message.id}
                        message={message}
                        isLast={index === conv.messages.length - 1}
                      />
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                );
              })()}
            </>
          )}
        </div>

        {/* Input Area */}
        {state.selectedConversation && (
          <form onSubmit={handleSendMessage} className="p-2 sm:p-4 border-t border-slate-200 bg-white">
            <div className="max-w-3xl mx-auto">
              {/* Selected files preview */}
              {state.selectedFiles.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {state.selectedFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                      <span className="text-sm text-carkson-navy truncate max-w-[200px]">{file.name}</span>
                      <span className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</span>
                      <button
                        type="button"
                        onClick={() => setState(prev => ({ ...prev, selectedFiles: prev.selectedFiles.filter((_, i) => i !== index) }))}
                        className="text-slate-400 hover:text-red-500"
                        aria-label={`Remove ${file.name}`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap gap-2 items-end">
                <div className="flex-1 flex items-center gap-2">
                  <label
                    htmlFor="admin-file-upload"
                    className="flex-shrink-0 relative flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 hover:bg-slate-100 hover:border-carkson-orange/50 transition-colors text-slate-400 hover:text-carkson-orange cursor-pointer"
                    aria-label="Attach files"
                  >
                    <input
                      type="file"
                      id="admin-file-upload"
                      multiple
                      accept="image/*,application/pdf,text/plain"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        setState(prev => ({ ...prev, selectedFiles: [...prev.selectedFiles, ...files] }));
                        e.target.value = '';
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-hidden="true"
                    />
                    <Paperclip className="w-5 h-5" />
                  </label>
                  <input
                    type="text"
                    value={state.inputValue}
                    onChange={(e) => setState(prev => ({ ...prev, inputValue: e.target.value }))}
                    placeholder="Type your reply..."
                    className="flex-1 h-10 px-4 rounded-lg border border-slate-200 focus:border-carkson-orange focus:ring-2 focus:ring-carkson-orange/20 focus:outline-none text-base"
                    disabled={state.isSending || state.selectedConversation.status === 'closed' || state.selectedConversation.status === 'archived'}
                    autoComplete="off"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!state.inputValue.trim() && state.selectedFiles.length === 0 || state.isSending || state.selectedConversation.status === 'closed' || state.selectedConversation.status === 'archived'}
                  className="flex-shrink-0 px-6 h-10 rounded-lg font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: '#ED9B40',
                    boxShadow: '0 2px 8px rgba(237, 155, 64, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#E08A30';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(237, 155, 64, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ED9B40';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(237, 155, 64, 0.3)';
                  }}
                >
                  {state.isSending ? (
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
                {state.selectedConversation.status !== 'closed' && state.selectedConversation.status !== 'archived' && (
                  <button
                    type="button"
                    onClick={handleCloseConversation}
                    className="flex-shrink-0 px-2 sm:px-4 h-10 rounded-lg font-medium text-sm text-red-500 hover:bg-red-50 border border-red-200 hover:border-red-300 transition-colors flex items-center justify-center gap-2"
                    title="Close this conversation (visitor will be notified)"
                  >
                    <X className="w-4 h-4" />
                    <span className="hidden sm:inline">Close</span>
                  </button>
                )}
              </div>
              {state.selectedConversation.status === 'waiting_human' && (
                <p className="text-xs text-carkson-orange mt-2 text-center">
                  Visitor is waiting for support. Send a message to join the conversation.
                </p>
              )}
              {(state.selectedConversation.status === 'closed' || state.selectedConversation.status === 'archived') && (
                <p className="text-xs text-slate-500 mt-2 text-center">
                  This conversation is closed. No new messages can be sent.
                </p>
              )}
            </div>
          </form>
        )}

        {/* Error Toast */}
        {state.error && (
          <div className="fixed bottom-6 right-6 z-50 animate-slide-in">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3 max-w-md shadow-lg">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <span className="text-sm text-red-700">{state.error}</span>
              <button
                onClick={() => setState(prev => ({ ...prev, error: null }))}
                className="ml-auto text-red-500 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Close Conversation Modal */}
      {state.showCloseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-red-500" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-carkson-navy">Close Conversation</h3>
              </div>
              <p className="text-slate-600 mb-6">
                Are you sure you want to close this conversation? The visitor will be notified that the support session has ended, and the AI assistant will become available again.
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setState(prev => ({ ...prev, showCloseModal: false }))}
                  className="px-4 py-2 rounded-lg font-medium text-sm text-slate-600 border border-slate-200 hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmCloseConversation}
                  className="px-4 py-2 rounded-lg font-medium text-sm text-white bg-red-500 hover:bg-red-600 transition-colors flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Close Conversation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile floating button to open sidebar */}
      {state.isSidebarCollapsed && (
        <button
          onClick={() => setState(prev => ({ ...prev, isSidebarCollapsed: false }))}
          className="fixed bottom-6 left-6 z-40 lg:hidden w-14 h-14 rounded-full shadow-lg flex items-center justify-center"
          style={{ backgroundColor: '#ED9B40', boxShadow: '0 4px 14px rgba(237, 155, 64, 0.4)' }}
          aria-label="Open conversations"
        >
          <MessageSquare className="w-7 h-7 text-white" />
          {(pendingCount > 0 || activeCount > 0) && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center animate-bounce">
              {pendingCount + activeCount > 9 ? '9+' : pendingCount + activeCount}
            </span>
          )}
        </button>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-in { animation: slide-in 0.3s ease-out; }
        .animate-fade-in { animation: fade-in 0.2s ease-out; }
      `}} />
    </div>
  );
}