/**
 * TanStack Query hooks for CarksonTech frontend.
 * Provides typed query hooks for all API endpoints.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { endpoints } from './api';

// Query keys factory
export const queryKeys = {
  company: {
    info: ['company', 'info'] as const,
    team: (params?: object) => ['company', 'team', params] as const,
    teamMember: (slug: string) => ['company', 'team', slug] as const,
    values: ['company', 'values'] as const,
    testimonials: (params?: object) => ['company', 'testimonials', params] as const,
    featuredTestimonials: ['company', 'testimonials', 'featured'] as const,
  },
  services: {
    list: (params?: object) => ['services', 'list', params] as const,
    detail: (slug: string) => ['services', 'detail', slug] as const,
    featured: ['services', 'featured'] as const,
    categories: ['services', 'categories'] as const,
  },
  portfolio: {
    projects: (params?: object) => ['portfolio', 'projects', params] as const,
    project: (slug: string) => ['portfolio', 'project', slug] as const,
    featuredProjects: ['portfolio', 'projects', 'featured'] as const,
    categories: ['portfolio', 'categories'] as const,
    category: (slug: string) => ['portfolio', 'category', slug] as const,
    industries: (params?: object) => ['portfolio', 'industries', params] as const,
    industry: (slug: string) => ['portfolio', 'industry', slug] as const,
    featuredIndustries: ['portfolio', 'industries', 'featured'] as const,
  },
  products: {
    list: (params?: object) => ['products', 'list', params] as const,
    detail: (slug: string) => ['products', 'detail', slug] as const,
    featured: ['products', 'featured'] as const,
    categories: ['products', 'categories'] as const,
    category: (slug: string) => ['products', 'category', slug] as const,
  },
  blog: {
    articles: (params?: object) => ['blog', 'articles', params] as const,
    article: (slug: string) => ['blog', 'article', slug] as const,
    relatedArticles: (slug: string) => ['blog', 'article', slug, 'related'] as const,
    featuredArticles: ['blog', 'articles', 'featured'] as const,
    latestArticles: ['blog', 'articles', 'latest'] as const,
    categories: ['blog', 'categories'] as const,
    category: (slug: string) => ['blog', 'category', slug] as const,
    tags: ['blog', 'tags'] as const,
    tag: (slug: string) => ['blog', 'tag', slug] as const,
    comments: (articleSlug: string, params?: object) =>
      ['blog', 'comments', articleSlug, params] as const,
  },
  enquiries: {
    list: (params?: object) => ['enquiries', 'list', params] as const,
    detail: (id: string) => ['enquiries', 'detail', id] as const,
  },
  newsletter: {
    list: (params?: object) => ['newsletter', 'list', params] as const,
  },
  auth: {
    me: ['auth', 'me'] as const,
  },
  health: ['health'] as const,
  chatbot: {
    settings: ['chatbot', 'settings'] as const,
    conversations: (sessionId?: string) => ['chatbot', 'conversations', sessionId] as const,
    conversation: (id: string) => ['chatbot', 'conversation', id] as const,
  },
};

// Default query options
const defaultQueryOptions = {
  staleTime: 5 * 60 * 1000, // 5 minutes
  gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  refetchOnWindowFocus: false,
  retry: 1,
};

// Company hooks
export const useCompanyInfo = () =>
  useQuery({
    queryKey: queryKeys.company.info,
    queryFn: () => endpoints.company.info(),
    ...defaultQueryOptions,
  });

export const useTeam = (params?: object) =>
  useQuery({
    queryKey: queryKeys.company.team(params),
    queryFn: () => endpoints.company.team(params),
    ...defaultQueryOptions,
  });

export const useTeamMember = (slug: string) =>
  useQuery({
    queryKey: queryKeys.company.teamMember(slug),
    queryFn: () => endpoints.company.teamMember(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useValues = () =>
  useQuery({
    queryKey: queryKeys.company.values,
    queryFn: () => endpoints.company.values(),
    ...defaultQueryOptions,
  });

export const useTestimonials = (params?: object) =>
  useQuery({
    queryKey: queryKeys.company.testimonials(params),
    queryFn: () => endpoints.company.testimonials(params),
    ...defaultQueryOptions,
  });

export const useFeaturedTestimonials = () =>
  useQuery({
    queryKey: queryKeys.company.featuredTestimonials,
    queryFn: () => endpoints.company.featuredTestimonials(),
    ...defaultQueryOptions,
  });

// Services hooks
export const useServices = (params?: object) =>
  useQuery({
    queryKey: queryKeys.services.list(params),
    queryFn: () => endpoints.services.list(params),
    ...defaultQueryOptions,
  });

export const useService = (slug: string) =>
  useQuery({
    queryKey: queryKeys.services.detail(slug),
    queryFn: () => endpoints.services.detail(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useFeaturedServices = () =>
  useQuery({
    queryKey: queryKeys.services.featured,
    queryFn: () => endpoints.services.featured(),
    ...defaultQueryOptions,
  });

export const useServiceCategories = () =>
  useQuery({
    queryKey: queryKeys.services.categories,
    queryFn: () => endpoints.services.categories(),
    ...defaultQueryOptions,
  });

// Portfolio hooks
export const useProjects = (params?: object) =>
  useQuery({
    queryKey: queryKeys.portfolio.projects(params),
    queryFn: () => endpoints.portfolio.projects(params),
    ...defaultQueryOptions,
  });

export const useProject = (slug: string) =>
  useQuery({
    queryKey: queryKeys.portfolio.project(slug),
    queryFn: () => endpoints.portfolio.project(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useFeaturedProjects = () =>
  useQuery({
    queryKey: queryKeys.portfolio.featuredProjects,
    queryFn: () => endpoints.portfolio.featuredProjects(),
    ...defaultQueryOptions,
  });

export const useProjectCategories = () =>
  useQuery({
    queryKey: queryKeys.portfolio.categories,
    queryFn: () => endpoints.portfolio.categories(),
    ...defaultQueryOptions,
  });

export const useProjectCategory = (slug: string) =>
  useQuery({
    queryKey: queryKeys.portfolio.category(slug),
    queryFn: () => endpoints.portfolio.category(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useIndustries = (params?: object) =>
  useQuery({
    queryKey: queryKeys.portfolio.industries(params),
    queryFn: () => endpoints.portfolio.industries(params),
    ...defaultQueryOptions,
  });

export const useIndustry = (slug: string) =>
  useQuery({
    queryKey: queryKeys.portfolio.industry(slug),
    queryFn: () => endpoints.portfolio.industry(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useFeaturedIndustries = () =>
  useQuery({
    queryKey: queryKeys.portfolio.featuredIndustries,
    queryFn: () => endpoints.portfolio.featuredIndustries(),
    ...defaultQueryOptions,
  });

// Products hooks
export const useProducts = (params?: object) =>
  useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: () => endpoints.products.list(params),
    ...defaultQueryOptions,
  });

export const useProduct = (slug: string) =>
  useQuery({
    queryKey: queryKeys.products.detail(slug),
    queryFn: () => endpoints.products.detail(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useFeaturedProducts = () =>
  useQuery({
    queryKey: queryKeys.products.featured,
    queryFn: () => endpoints.products.featured(),
    ...defaultQueryOptions,
  });

export const useProductCategories = () =>
  useQuery({
    queryKey: queryKeys.products.categories,
    queryFn: () => endpoints.products.categories(),
    ...defaultQueryOptions,
  });

export const useProductCategory = (slug: string) =>
  useQuery({
    queryKey: queryKeys.products.category(slug),
    queryFn: () => endpoints.products.category(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

// Blog hooks
export const useArticles = (params?: object) =>
  useQuery({
    queryKey: queryKeys.blog.articles(params),
    queryFn: () => endpoints.blog.articles(params),
    ...defaultQueryOptions,
  });

export const useArticle = (slug: string) =>
  useQuery({
    queryKey: queryKeys.blog.article(slug),
    queryFn: () => endpoints.blog.article(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useFeaturedArticles = () =>
  useQuery({
    queryKey: queryKeys.blog.featuredArticles,
    queryFn: () => endpoints.blog.featuredArticles(),
    ...defaultQueryOptions,
  });

export const useLatestArticles = () =>
  useQuery({
    queryKey: queryKeys.blog.latestArticles,
    queryFn: () => endpoints.blog.latestArticles(),
    ...defaultQueryOptions,
  });

export const useRelatedArticles = (slug: string) =>
  useQuery({
    queryKey: queryKeys.blog.relatedArticles(slug),
    queryFn: () => endpoints.blog.relatedArticles(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useBlogCategories = () =>
  useQuery({
    queryKey: queryKeys.blog.categories,
    queryFn: () => endpoints.blog.categories(),
    ...defaultQueryOptions,
  });

export const useBlogCategory = (slug: string) =>
  useQuery({
    queryKey: queryKeys.blog.category(slug),
    queryFn: () => endpoints.blog.category(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useBlogTags = () =>
  useQuery({
    queryKey: queryKeys.blog.tags,
    queryFn: () => endpoints.blog.tags(),
    ...defaultQueryOptions,
  });

export const useBlogTag = (slug: string) =>
  useQuery({
    queryKey: queryKeys.blog.tag(slug),
    queryFn: () => endpoints.blog.tag(slug),
    ...defaultQueryOptions,
    enabled: !!slug,
  });

export const useArticleComments = (articleSlug: string, params?: object) =>
  useQuery({
    queryKey: queryKeys.blog.comments(articleSlug, params),
    queryFn: () => endpoints.blog.comments(articleSlug, params),
    ...defaultQueryOptions,
    enabled: !!articleSlug,
  });

// Mutation hooks
export const useCreateEnquiry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: object) => endpoints.enquiries.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enquiries'] });
    },
  });
};

export const useSubscribeNewsletter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: object) => endpoints.newsletter.subscribe(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['newsletter'] });
    },
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ articleSlug, data }: { articleSlug: string; data: object }) =>
      endpoints.blog.createComment(articleSlug, data),
    onSuccess: (_, { articleSlug }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.comments(articleSlug) });
    },
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      endpoints.auth.login(email, password),
    onSuccess: (data) => {
      if (data.data?.access) {
        localStorage.setItem('access_token', data.data.access);
      }
      if (data.data?.refresh) {
        localStorage.setItem('refresh_token', data.data.refresh);
      }
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => endpoints.auth.logout(),
    onSuccess: () => {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      queryClient.clear();
    },
  });
};

export const useAuthMe = () =>
  useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: () => endpoints.auth.me(),
    ...defaultQueryOptions,
    enabled: !!localStorage.getItem('access_token'),
    retry: false,
  });

// Health check
export const useHealthCheck = () =>
  useQuery({
    queryKey: queryKeys.health,
    queryFn: () => endpoints.health(),
    ...defaultQueryOptions,
    retry: false,
  });

// Chatbot hooks
export const useChatbotSettings = () =>
  useQuery({
    queryKey: queryKeys.chatbot.settings,
    queryFn: () => endpoints.chatbot.settings(),
    ...defaultQueryOptions,
  });

export const useConversation = (sessionId: string) =>
  useQuery({
    queryKey: queryKeys.chatbot.conversations(sessionId),
    queryFn: () => endpoints.chatbot.conversations.list({ session_id: sessionId }),
    ...defaultQueryOptions,
    enabled: !!sessionId,
  });

export const useConversationDetail = (id: string) =>
  useQuery({
    queryKey: queryKeys.chatbot.conversation(id),
    queryFn: () => endpoints.chatbot.conversations.detail(id),
    ...defaultQueryOptions,
    enabled: !!id,
  });

export const useCreateConversation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: object) => endpoints.chatbot.conversations.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chatbot', 'conversations'] });
    },
  });
};

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ conversationId, data }: { conversationId: string; data: object }) =>
      endpoints.chatbot.conversations.sendMessage(conversationId, data),
    onSuccess: (_, { conversationId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.chatbot.conversation(conversationId) });
    },
  });
};

export const useRequestHumanSupport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ conversationId, data }: { conversationId: string; data: object }) =>
      endpoints.chatbot.conversations.requestHumanSupport(conversationId, data),
    onSuccess: (_, { conversationId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.chatbot.conversation(conversationId) });
    },
  });
};

export const useCloseConversation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (conversationId: string) => endpoints.chatbot.conversations.close(conversationId),
    onSuccess: (_, conversationId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.chatbot.conversation(conversationId) });
    },
  });
};

export const useSwitchToAI = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (conversationId: string) => endpoints.chatbot.conversations.switchToAI(conversationId),
    onSuccess: (_, conversationId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.chatbot.conversation(conversationId) });
    },
  });
};