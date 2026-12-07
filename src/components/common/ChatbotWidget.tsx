import { useState, useEffect, useRef, useCallback } from 'react';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { MessageSquare, Send, Loader2, Bot, User, Headphones, AlertCircle, CheckCircle, Paperclip, Image, FileText, Minimize } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { endpoints } from '../../services/api';
import type { ConversationDetail, ChatMessage, ConversationStatus, MessageRole, SendMessageResponse, HumanSupportResponse, ChatbotSettings, ChatbotState, MessageAttachment } from '../../services/types';
import { ScrollReveal } from '../../components/ui/ScrollReveal';

const CHATBOT_STORAGE_KEY = 'carksontech_chatbot_session';
const CONVERSATION_STORAGE_KEY = 'carksontech_conversation_id';
const POLLING_INTERVAL = 3000; // 3 seconds
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'text/plain'];

interface ChatbotWidgetProps {
  className?: string;
}

function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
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
      return 'You';
  }
}

function getStatusLabel(status: ConversationStatus): string {
  switch (status) {
    case 'waiting_human':
      return 'Waiting for support...';
    case 'human_active':
      return 'Connected to support agent';
    case 'closed':
      return 'Conversation closed';
    case 'archived':
      return 'Archived';
    default:
      return 'AI Assistant active';
  }
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-2" aria-live="polite" aria-label="Typing indicator">
      <div className="flex gap-1" role="status" aria-label="AI is typing">
        <span className="w-2 h-2 bg-carkson-orange rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-2 h-2 bg-carkson-orange rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="w-2 h-2 bg-carkson-orange rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
      <span className="text-xs text-slate-400">AI is typing...</span>
    </div>
  );
}

function AttachmentPreview({ attachment }: { attachment: MessageAttachment }) {
  const isImage = attachment.is_image || attachment.mime_type.startsWith('image/');
  
  if (isImage && attachment.file_url) {
    return (
      <a href={attachment.file_url} target="_blank" rel="noopener noreferrer" className="block max-w-xs">
        <img 
          src={attachment.file_url} 
          alt={attachment.filename}
          className="rounded-lg max-h-48 w-auto object-contain shadow-sm border border-slate-200"
          loading="lazy"
        />
      </a>
    );
  }
  
  return (
    <a href={attachment.file_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors max-w-xs">
      <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#ED9B40', color: 'white' }}>
        {attachment.mime_type.startsWith('image/') ? <Image className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-carkson-navy truncate">{attachment.filename}</p>
        <p className="text-xs text-slate-500">{(attachment.file_size / 1024).toFixed(1)} KB</p>
      </div>
    </a>
  );
}

function MessageBubble({ message, isLast }: { message: ChatMessage; isLast: boolean }) {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';
  const isHuman = message.role === 'human_agent';

  const bubbleClass = isUser
    ? 'bg-carkson-navy text-white rounded-2xl rounded-br-md'
    : isSystem
    ? 'bg-slate-100 text-slate-600 rounded-2xl rounded-bl-md border border-slate-200'
    : isHuman
    ? 'bg-carkson-mint/10 text-carkson-navy rounded-2xl rounded-bl-md border border-carkson-mint/30'
    : 'bg-white text-carkson-body-text rounded-2xl rounded-bl-md shadow-sm border border-slate-100';

  return (
    <div
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''} ${isLast ? 'pb-4' : 'pb-2'}`}
      role="article"
      aria-label={`${getRoleLabel(message.role)} message`}
    >
      {!isUser && !isSystem && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium" style={{ backgroundColor: isHuman ? '#61C9A8' : '#ED9B40', color: 'white' }}>
          {getRoleIcon(message.role)}
        </div>
      )}
      <div className={`max-w-[75%] ${isUser ? 'text-right' : ''}`}>
        {!isUser && !isSystem && (
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-carkson-navy">{getRoleLabel(message.role)}</span>
            <span className="text-xs text-slate-400">{formatTime(message.created_at)}</span>
          </div>
        )}
        <div className={`inline-block px-4 py-2.5 ${bubbleClass}`}>
          {isUser ? (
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
              {message.attachments.map((attachment: MessageAttachment) => (
                <AttachmentPreview key={attachment.id} attachment={attachment} />
              ))}
            </div>
          )}
          {isLast && isUser && (
            <span className="inline-flex items-center gap-1 text-xs mt-1 text-slate-400">
              <CheckCircle className="w-3 h-3" aria-hidden="true" />
              Sent
            </span>
          )}
        </div>
        {isSystem && (
          <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
            <span>{formatTime(message.created_at)}</span>
          </div>
        )}
        {isUser && (
          <div className="flex items-center gap-1 mt-1 justify-end text-xs text-slate-400">
            <span>{formatTime(message.created_at)}</span>
          </div>
        )}
      </div>
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium bg-slate-200 text-slate-600">
          <User className="w-4 h-4" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

function QuickReplies({ replies, onSelect, disabled }: { replies: string[]; onSelect: (text: string) => void; disabled?: boolean }) {
  if (!replies.length) return null;

  return (
    <div className="flex flex-wrap gap-2 px-4 pb-4" role="group" aria-label="Quick reply suggestions">
      {replies.map((reply, index) => (
        <button
          key={index}
          onClick={() => onSelect(reply)}
          disabled={disabled}
          className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border border-carkson-orange/30 text-carkson-orange hover:bg-carkson-orange/10 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: 'rgba(237, 155, 64, 0.05)' }}
        >
          {reply}
        </button>
      ))}
    </div>
  );
}

export function ChatbotWidget({ className = '' }: ChatbotWidgetProps) {
  const [state, setState] = useState<ChatbotState>({
    isOpen: false,
    isMinimized: false,
    conversation: null,
    sessionId: '',
    isLoading: false,
    isTyping: false,
    error: null,
    unreadCount: 0,
  });

  const [inputValue, setInputValue] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [settings, setSettings] = useState<ChatbotSettings | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  // Initialize session ID
  useEffect(() => {
    let sessionId = localStorage.getItem(CHATBOT_STORAGE_KEY);
    if (!sessionId) {
      sessionId = generateSessionId();
      localStorage.setItem(CHATBOT_STORAGE_KEY, sessionId);
    }
    setState(prev => ({ ...prev, sessionId }));

    // Check for existing conversation
    const conversationId = localStorage.getItem(CONVERSATION_STORAGE_KEY);
    if (conversationId) {
      // We'll load it when the chat opens
    }
  }, []);

  // Load settings
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await endpoints.chatbot.settings();
        setSettings(response.data);
      } catch (error) {
        console.error('Failed to load chatbot settings:', error);
      }
    };
    loadSettings();
  }, []);

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [state.conversation?.messages, scrollToBottom]);

  // Create conversation mutation
  const createConversationMutation = useMutation({
    mutationFn: (data: object) => endpoints.chatbot.conversations.create(data),
    onSuccess: (response) => {
      const conversation = response.data;
      localStorage.setItem(CONVERSATION_STORAGE_KEY, conversation.id);
      setState(prev => ({ ...prev, conversation, isLoading: false }));
    },
    onError: (error) => {
      setState(prev => ({ ...prev, isLoading: false, error: 'Failed to start conversation' }));
      console.error('Create conversation error:', error);
    },
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: ({ conversationId, data }: { conversationId: string; data: object }) =>
      endpoints.chatbot.conversations.sendMessage(conversationId, data),
    onMutate: async ({ conversationId, data }) => {
      await queryClient.cancelQueries({ queryKey: ['chatbot', 'conversation', conversationId] });
      const previousConversation = queryClient.getQueryData(['chatbot', 'conversation', conversationId]);

      // Extract content from FormData or object
      const content = data instanceof FormData ? data.get('content') : (data as any).content;

      // Optimistically update
      const userMessage: ChatMessage = {
        id: `temp_${Date.now()}`,
        role: 'user',
        content: content || '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      queryClient.setQueryData(['chatbot', 'conversation', conversationId], (old: ConversationDetail | undefined) => {
        if (!old || !Array.isArray(old.messages)) return old;
        return {
          ...old,
          messages: [...old.messages, userMessage],
        };
      });

      // Also update local state for immediate UI feedback
      setState(prev => ({
        ...prev,
        conversation: prev.conversation && Array.isArray(prev.conversation.messages) ? {
          ...prev.conversation,
          messages: [...prev.conversation.messages, userMessage],
        } : null,
      }));

      return { previousConversation };
    },
    onSuccess: (response, { conversationId }) => {
      const result = response.data as SendMessageResponse;
      const messagesToAdd = result.ai_message ? [result.user_message, result.ai_message] : [result.user_message];
      
      queryClient.setQueryData(['chatbot', 'conversation', conversationId], (old: ConversationDetail | undefined) => {
        if (!old || !Array.isArray(old.messages)) return old;
        // Replace the temp user message with the real one from server, then add AI message
        const messagesWithoutTemp = old.messages.filter(m => !String(m.id).startsWith('temp_'));
        return {
          ...old,
          messages: [...messagesWithoutTemp, ...messagesToAdd],
          status: result.conversation_status,
        };
      });
      setState(prev => ({
        ...prev,
        conversation: prev.conversation && Array.isArray(prev.conversation.messages) ? {
          ...prev.conversation,
          messages: [...prev.conversation.messages.filter(m => !String(m.id).startsWith('temp_')), ...messagesToAdd],
          status: result.conversation_status
        } : null
      }));
    },
    onError: (error: any, _, context) => {
      if (context?.previousConversation) {
        const prevConv = context.previousConversation as ConversationDetail;
        if (prevConv && prevConv.id) {
          queryClient.setQueryData(['chatbot', 'conversation', prevConv.id], context.previousConversation);
        }
      }
      // Rollback local state
      if (context?.previousConversation) {
        setState(prev => ({
          ...prev,
          conversation: context.previousConversation as ConversationDetail | null,
        }));
      }
      const errorMessage = error?.response?.data?.detail || error?.response?.data?.message || error?.message || 'Failed to send message';
      setState(prev => ({ ...prev, error: errorMessage }));
      console.error('Send message error:', error);
    },
    onSettled: (_, __, { conversationId }) => {
      queryClient.invalidateQueries({ queryKey: ['chatbot', 'conversation', conversationId] });
      setState(prev => ({ ...prev, isTyping: false }));
    },
  });

  // Request human support mutation
  const requestHumanSupportMutation = useMutation({
    mutationFn: ({ conversationId, data }: { conversationId: string; data: object }) =>
      endpoints.chatbot.conversations.requestHumanSupport(conversationId, data),
    onSuccess: (response, { conversationId }) => {
      const result = response.data as HumanSupportResponse;
      queryClient.setQueryData(['chatbot', 'conversation', conversationId], (old: ConversationDetail | undefined) => {
        if (!old) return old;
        return {
          ...old,
          messages: [...old.messages, result.system_message],
          status: result.conversation_status,
        };
      });
      setState(prev => ({
        ...prev,
        conversation: prev.conversation ? {
          ...prev.conversation,
          messages: [...prev.conversation.messages, result.system_message],
          status: result.conversation_status
        } : null
      }));
    },
    onError: (error) => {
      setState(prev => ({ ...prev, error: 'Failed to request human support' }));
      console.error('Request human support error:', error);
    },
  });

  // Handle sending a message
  const handleSendMessage = useCallback(async (content: string, files: File[] = []) => {
    if (!content.trim() && files.length === 0) return;
    if (!state.conversation || state.isTyping) return;

    // Validate files
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        setState(prev => ({ ...prev, error: `File ${file.name} exceeds 10MB limit` }));
        return;
      }
      if (!ALLOWED_TYPES.includes(file.type)) {
        setState(prev => ({ ...prev, error: `File type ${file.type} not allowed` }));
        return;
      }
    }

    const conversationId = state.conversation.id;
    setState(prev => ({ ...prev, isTyping: true, error: null }));

    // Create FormData
    const formData = new FormData();
    formData.append('content', content.trim());
    files.forEach(file => formData.append('attachments', file));

    sendMessageMutation.mutate({
      conversationId,
      data: formData,
    });

    // Clear selected files
    setSelectedFiles([]);
  }, [state.conversation, state.isTyping, sendMessageMutation]);

  // Handle quick reply selection
  const handleQuickReply = useCallback((text: string) => {
    handleSendMessage(text);
  }, [handleSendMessage]);

  // Handle human support request
  const handleRequestHumanSupport = useCallback(() => {
    if (!state.conversation) return;
    requestHumanSupportMutation.mutate({
      conversationId: state.conversation.id,
      data: { reason: 'Visitor requested human support' },
    });
  }, [state.conversation, requestHumanSupportMutation]);

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() || selectedFiles.length > 0) {
      handleSendMessage(inputValue.trim(), selectedFiles);
      setInputValue('');
    }
  };

  // Toggle chat open/closed
  const toggleChat = () => {
    setState(prev => {
      const newIsOpen = !prev.isOpen;
      if (newIsOpen && !prev.conversation && !prev.isLoading) {
        // Load existing conversation or create new one
        const conversationId = localStorage.getItem(CONVERSATION_STORAGE_KEY);
        if (conversationId) {
          // Load existing conversation
          endpoints.chatbot.conversations.detail(conversationId).then(response => {
            const conversation = response.data;
            // If conversation is closed, clear and start fresh
            if (conversation.status === 'closed') {
              localStorage.removeItem(CONVERSATION_STORAGE_KEY);
              createConversation();
            } else {
              setState(s => ({ ...s, conversation, isLoading: false }));
            }
          }).catch(() => {
            // Create new if failed
            createConversation();
          });
        } else {
          createConversation();
        }
      } else if (!newIsOpen) {
        // Clear everything when closing
        localStorage.removeItem(CONVERSATION_STORAGE_KEY);
      }
      return { 
        ...prev, 
        isOpen: newIsOpen, 
        isMinimized: false, 
        unreadCount: 0,
        conversation: newIsOpen ? prev.conversation : null,
        isTyping: newIsOpen ? prev.isTyping : false,
        error: newIsOpen ? prev.error : null,
      };
    });
    if (!state.isOpen) {
      // Clear local state when closing
      setInputValue('');
      setSelectedFiles([]);
    }
  };

  const createConversation = () => {
    setState(prev => ({ ...prev, isLoading: true }));
    createConversationMutation.mutate({
      session_id: state.sessionId,
      visitor_user_agent: navigator.userAgent,
      visitor_referrer: document.referrer || window.location.href,
    });
  };

  // Minimize chat - clear everything
  const minimizeChat = () => {
    setState(prev => ({ 
      ...prev, 
      isMinimized: true,
      isOpen: false,
      conversation: null,
      inputValue: '',
      selectedFiles: [],
      isTyping: false,
      error: null,
      unreadCount: 0,
    }));
    localStorage.removeItem(CONVERSATION_STORAGE_KEY);
  };

  // Check for new messages when window gains focus
  useEffect(() => {
    const handleFocus = () => {
      if (state.isOpen && state.conversation) {
        queryClient.invalidateQueries({ queryKey: ['chatbot', 'conversation', state.conversation.id] });
      }
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [state.isOpen, state.conversation, queryClient]);

  // Poll for new messages when human support is active
  const isPollingActive = state.conversation?.status === 'waiting_human' || state.conversation?.status === 'human_active';
  const conversationId = state.conversation?.id;

  const { data: polledConversation } = useQuery({
    queryKey: ['chatbot', 'conversation', conversationId],
    queryFn: () => endpoints.chatbot.conversations.detail(conversationId!),
    enabled: !!conversationId && isPollingActive && state.isOpen,
    refetchInterval: POLLING_INTERVAL,
    refetchIntervalInBackground: false,
  });

  // Update local state when polled data has new messages
  useEffect(() => {
    if (polledConversation?.data && state.conversation) {
      const newMessages = polledConversation.data.messages;
      const oldMessages = state.conversation.messages;
      
      // Check if conversation was closed by admin
      if (polledConversation.data.status === 'closed' && state.conversation.status !== 'closed') {
        // Admin closed the conversation - clear and start fresh
        localStorage.removeItem(CONVERSATION_STORAGE_KEY);
        setState(prev => ({ ...prev, conversation: null }));
        createConversation();
        return;
      }
      
      // Check if there are new messages
      if (newMessages.length > oldMessages.length) {
        const newMessageCount = newMessages.length - oldMessages.length;
        const addedMessages = newMessages.slice(-newMessageCount);
        
        // Check if any of the new messages are from human_agent or system
        const hasNewExternalMessages = addedMessages.some((m: ChatMessage) => m.role === 'human_agent' || m.role === 'system');
        
        if (hasNewExternalMessages) {
          setState(prev => ({
            ...prev,
            conversation: prev.conversation ? {
              ...prev.conversation,
              messages: newMessages,
              status: polledConversation.data.status,
            } : null,
            unreadCount: prev.isOpen ? 0 : prev.unreadCount + newMessageCount,
          }));
          
          queryClient.setQueryData(['chatbot', 'conversation', conversationId!], polledConversation.data);
        } else if (polledConversation.data.status !== state.conversation.status) {
          setState(prev => ({
            ...prev,
            conversation: prev.conversation ? {
              ...prev.conversation,
              status: polledConversation.data.status,
            } : null,
          }));
          queryClient.setQueryData(['chatbot', 'conversation', conversationId!], polledConversation.data);
        }
      } else if (polledConversation.data.status !== state.conversation.status) {
        setState(prev => ({
          ...prev,
          conversation: prev.conversation ? {
            ...prev.conversation,
            status: polledConversation.data.status,
          } : null,
        }));
        queryClient.setQueryData(['chatbot', 'conversation', conversationId!], polledConversation.data);
      }
    }
  }, [polledConversation, state.conversation, conversationId, queryClient, state.isOpen]);

  // Persist conversation to localStorage
  useEffect(() => {
    if (state.conversation) {
      localStorage.setItem(CONVERSATION_STORAGE_KEY, state.conversation.id);
    }
  }, [state.conversation]);

  const isHumanSupportActive = state.conversation?.status === 'waiting_human' || state.conversation?.status === 'human_active';
  const isWaitingForHuman = state.conversation?.status === 'waiting_human';
  const conversation = state.conversation;

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      {/* Chat Window */}
      <ScrollReveal variant="slide-up" delay={100}>
        <div
          className={`
            fixed bottom-20 right-0 w-full max-w-sm md:max-w-md lg:max-w-lg
            bg-white rounded-card-lg shadow-card-lg border border-slate-100
            flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right
            ${state.isOpen ? (state.isMinimized ? 'opacity-0 scale-95 pointer-events-none h-16' : 'opacity-100 scale-100 h-[500px] md:h-[600px]') : 'opacity-0 scale-95 pointer-events-none'}
          `}
          role="dialog"
          aria-label="CarksonTech Support Chat"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-gradient-to-r from-carkson-navy to-carkson-navy-light">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#ED9B40' }}>
                <MessageSquare className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-white">CarksonTech Support</h3>
                <p className="text-xs text-slate-300">{getStatusLabel(state.conversation?.status || 'active')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Human support indicator */}
              {isHumanSupportActive && (
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium bg-carkson-mint/20 text-carkson-mint">
                  <Headphones className="w-3 h-3" aria-hidden="true" />
                  {isWaitingForHuman ? 'Waiting for agent...' : 'Agent connected'}
                </span>
              )}
              <button
                onClick={minimizeChat}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Minimize chat"
              >
                <Minimize className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-2"
            aria-live="polite"
            aria-label="Conversation messages"
          >
            {state.isLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="flex flex-col items-center gap-3 text-slate-500">
                  <Loader2 className="w-8 h-8 animate-spin text-carkson-orange" aria-hidden="true" />
                  <span>Loading conversation...</span>
                </div>
              </div>
             ) : conversation && Array.isArray(conversation.messages) ? (
              <>
                {conversation.messages.map((message, index) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    isLast={index === conversation.messages.length - 1}
                  />
                ))}
                {state.isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">
                <p className="text-center">Click the chat button to start a conversation</p>
              </div>
            )}
          </div>

          {/* Quick Replies */}
          {conversation && Array.isArray(conversation.messages) && !isHumanSupportActive && conversation.messages.length > 0 && settings?.quick_replies && (
            <QuickReplies
              replies={settings.quick_replies}
              onSelect={handleQuickReply}
              disabled={state.isTyping}
            />
          )}

          {/* Human Support Notice */}
          {isWaitingForHuman && (
            <div className="px-4 py-3 bg-carkson-orange/5 border-t border-carkson-orange/20">
              <div className="flex items-center gap-2 text-sm text-carkson-navy">
                <AlertCircle className="w-4 h-4 text-carkson-orange" aria-hidden="true" />
                <span>Your request has been sent to our support team. A human agent will respond shortly.</span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {state.error && (
            <div className="px-4 py-3 bg-red-50 border-t border-red-200">
              <div className="flex items-center gap-2 text-sm text-red-700">
                <AlertCircle className="w-4 h-4" aria-hidden="true" />
                <span>{state.error}</span>
                <button
                  onClick={() => setState(prev => ({ ...prev, error: null }))}
                  className="ml-auto text-red-500 hover:text-red-700 text-xl leading-none"
                >
                  ×
                </button>
              </div>
            </div>
          )}

          {/* Input Area */}
          {state.conversation && (
            <form onSubmit={handleSubmit} className="p-4 border-t border-slate-100 bg-slate-50">
              {/* Selected files preview */}
              {selectedFiles.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                      <span className="text-sm text-carkson-navy truncate max-w-[200px]">{file.name}</span>
                      <span className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</span>
                      <button
                        type="button"
                        onClick={() => setSelectedFiles(prev => prev.filter((_, i) => i !== index))}
                        className="text-slate-400 hover:text-red-500 text-xl leading-none"
                        aria-label={`Remove ${file.name}`}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
               <div className="flex gap-2 items-end">
                <div className="flex-1 flex items-center gap-2">
                  <label
                    htmlFor="file-upload"
                    className="flex-shrink-0 relative flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 hover:bg-slate-100 hover:border-carkson-orange/50 transition-colors text-slate-400 hover:text-carkson-orange cursor-pointer"
                    aria-label="Attach files"
                  >
                    <input
                      type="file"
                      id="file-upload"
                      multiple
                      accept="image/*,application/pdf,text/plain"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        setSelectedFiles(prev => [...prev, ...files]);
                        e.target.value = '';
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-hidden="true"
                    />
                    <Paperclip className="w-5 h-5" />
                  </label>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={isHumanSupportActive ? 'Type your message for the support agent...' : 'Type your message...'}
                    className="flex-1 h-10 px-4 rounded-card border border-slate-200 focus:border-carkson-orange focus:ring-2 focus:ring-carkson-orange/20 focus:outline-none text-base sm:text-sm"
                    disabled={state.isTyping}
                    aria-label={isHumanSupportActive ? 'Message for support agent' : 'Message for AI assistant'}
                    autoComplete="off"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!inputValue.trim() && selectedFiles.length === 0 || state.isTyping}
                  className="flex-shrink-0 px-4 h-10 rounded-card font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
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
                  {state.isTyping ? (
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {!isHumanSupportActive && conversation?.status === 'active' && (
                <button
                  type="button"
                  onClick={handleRequestHumanSupport}
                  className="w-full mt-2 px-4 py-2 rounded-card font-medium text-sm text-carkson-orange border border-carkson-orange/30 hover:bg-carkson-orange/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Headphones className="w-4 h-4" aria-hidden="true" />
                  Speak to Human Support
                </button>
              )}
            </form>
          )}
        </div>
      </ScrollReveal>

      {/* Floating Button */}
      <button
        onClick={toggleChat}
        className={`
          w-14 h-14 rounded-full shadow-card-lg hover:shadow-card-hover
          flex items-center justify-center transition-all duration-300
          ${state.isOpen ? 'scale-90' : ''}
        `}
        style={{
          backgroundColor: '#ED9B40',
          boxShadow: '0 4px 14px rgba(237, 155, 64, 0.4)'
        }}
        onMouseEnter={(e) => {
          if (!state.isOpen) {
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(237, 155, 64, 0.6)';
            e.currentTarget.style.transform = 'scale(1.05)';
          }
        }}
        onMouseLeave={(e) => {
          if (!state.isOpen) {
            e.currentTarget.style.boxShadow = '0 4px 14px rgba(237, 155, 64, 0.4)';
            e.currentTarget.style.transform = 'scale(1)';
          }
        }}
        aria-label={state.isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={state.isOpen}
      >
        {state.isOpen ? (
          <span className="text-2xl leading-none" aria-hidden="true">×</span>
        ) : (
          <>
            <MessageSquare className="w-7 h-7 text-white" aria-hidden="true" />
            {state.unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center animate-bounce">
                {state.unreadCount > 9 ? '9+' : state.unreadCount}
              </span>
            )}
          </>
        )}
      </button>
    </div>
  );
}