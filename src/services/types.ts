/**
 * TypeScript types for CarksonTech API responses.
 * Matches the Django REST Framework serializers.
 */

// Base types
export interface BaseModel {
  id: string | number;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// Company types
export interface CompanyInfo extends BaseModel {
  name: string;
  tagline: string;
  description: string;
  mission: string;
  vision: string;
  founded_year: number;
  employees_count: string;
  projects_completed: string;
  client_satisfaction: string;
  email: string;
  phone: string;
  address: string;
  whatsapp_number: string;
  linkedin_url: string;
  twitter_url: string;
  github_url: string;
  dribbble_url: string;
  logo: string | null;
  logo_url: string | null;
  favicon: string | null;
  favicon_url: string | null;
}

export interface TeamMember extends BaseModel {
  name: string;
  role: string;
  bio: string;
  image: string | null;
  image_url: string | null;
  linkedin_url: string;
  twitter_url: string;
  github_url: string;
  email: string;
  order: number;
  is_active: boolean;
  is_featured: boolean;
  skills: string[];
}

export interface Value extends BaseModel {
  title: string;
  description: string;
  icon: string;
  order: number;
  is_active: boolean;
}

export interface Testimonial extends BaseModel {
  client_name: string;
  client_title: string;
  client_company: string;
  content: string;
  photo: string | null;
  photo_url: string | null;
  company_logo: string | null;
  company_logo_url: string | null;
  rating: number;
  is_featured: boolean;
  is_active: boolean;
  order: number;
}

// Services types
export interface ServiceCapability {
  id: string | number;
  name: string;
  description: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ServiceFeature {
  id: string | number;
  name: string;
  description: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ServiceFeatureList {
  title: string;
  description: string;
}

export interface ProcessStep {
  step_number: number;
  title: string;
  description: string;
}

export interface ServiceListItem extends BaseModel {
  name: string;
  slug: string;
  short_description: string;
  icon: string;
  color: string;
  is_featured: boolean;
  is_active: boolean;
  order: number;
  starting_price: string | null;
}

export interface ServiceDetail extends ServiceListItem {
  full_description: string;
  capabilities: ServiceCapability[];
  features: ServiceFeature[];
  process_steps: ProcessStep[];
  faqs: Array<{ question: string; answer: string }>;
  meta_title: string;
  meta_description: string;
  og_image: string | null;
  og_image_url: string | null;
}

// Portfolio types
export interface ProjectCategory extends BaseModel {
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  is_active: boolean;
  projects_count: number;
}

export interface ProjectImage {
  id: number;
  image: string;
  image_url: string | null;
  caption: string;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectListItem extends BaseModel {
  name: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  short_description: string;
  image: string | null;
  image_url: string | null;
  featured_image_url: string | null;
  technologies: string;
  technologies_list: string[];
  client: string;
  project_url: string;
  github_url: string;
  is_featured: boolean;
  is_active: boolean;
  order: number;
  start_date: string | null;
  end_date: string | null;
}

export interface ProjectDetail extends ProjectListItem {
  description: string;
  featured_image_url: string | null;
  contribution: string;
  challenge: string;
  solution: string;
  results: string;
  images: ProjectImage[];
  meta_title: string;
  meta_description: string;
  og_image: string | null;
  og_image_url: string | null;
  client: string;
  project_url: string;
  github_url: string;
  start_date: string | null;
  end_date: string | null;
  title: string;
}

export interface Industry extends BaseModel {
  name: string;
  slug: string;
  description: string;
  short_description: string;
  icon: string;
  color: string;
  challenges: string;
  challenges_list: string[];
  solutions: string;
  solutions_list: string[];
  is_featured: boolean;
  is_active: boolean;
  order: number;
  projects_count: number;
  case_studies_count: number;
}

export interface IndustryCaseStudy extends BaseModel {
  title: string;
  slug: string;
  industry: Industry;
  short_description: string;
  challenge: string;
  solution: string;
  results: string;
  technologies: string;
  technologies_list: string[];
  metrics: Array<{ label: string; value: string }>;
  testimonial: string | null;
  testimonial_author: string | null;
  testimonial_role: string | null;
  image: string | null;
  image_url: string | null;
  is_featured: boolean;
  is_active: boolean;
  order: number;
}

// Products types
export interface ProductCategory extends BaseModel {
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  is_active: boolean;
  products_count: number;
}

export interface ProductImage {
  id: number;
  image: string;
  image_url: string | null;
  caption: string;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface ProductListItem extends BaseModel {
  name: string;
  slug: string;
  category: ProductCategory;
  short_description: string;
  image: string | null;
  image_url: string | null;
  features: string;
  features_list: string[];
  pricing: string;
  status: string;
  is_featured: boolean;
  is_active: boolean;
  order: number;
}

export interface ProductDetail extends ProductListItem {
  description: string;
  image_url: string | null;
  images: ProductImage[];
  website_url: string;
  documentation_url: string;
  meta_title: string;
  meta_description: string;
  og_image: string | null;
  og_image_url: string | null;
}

// Blog types
export interface Category extends BaseModel {
  name: string;
  slug: string;
  description: string;
  color: string;
  is_active: boolean;
  order: number;
  articles_count: number;
}

export interface Tag extends BaseModel {
  name: string;
  slug: string;
  color: string;
  articles_count: number;
}

export interface ArticleImage {
  id: number;
  image: string;
  image_url: string | null;
  caption: string;
  alt_text: string;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  article: number;
  parent: number | null;
  name: string;
  email: string;
  website: string;
  content: string;
  status: string;
  replies: Comment[];
  created_at: string;
  updated_at: string;
}

export interface ArticleListItem extends BaseModel {
  title: string;
  slug: string;
  excerpt: string;
  author_name: string | null;
  category: Category | null;
  tags: Tag[];
  featured_image: string | null;
  featured_image_url: string | null;
  is_featured: boolean;
  reading_time: number;
  views_count: number;
  published_at: string | null;
}

export interface ArticleDetail extends ArticleListItem {
  content: string;
  author_email: string | null;
  images: ArticleImage[];
  allow_comments: boolean;
  meta_title: string;
  meta_description: string;
  og_title: string;
  og_description: string;
  og_image: string | null;
  og_image_url: string | null;
  comments_count: number;
}

// Enquiries types
export interface EnquiryListItem extends BaseModel {
  name: string;
  email: string;
  phone: string;
  company: string;
  enquiry_type: string;
  subject: string;
  status: string;
  priority: string;
  assigned_to: number | null;
  whatsapp_url: string | null;
  responses_count: number;
}

export interface EnquiryDetail extends EnquiryListItem {
  message: string;
  notes: string;
  ip_address: string | null;
  user_agent: string;
  referrer: string;
  responses: EnquiryResponse[];
}

export interface EnquiryResponse extends BaseModel {
  enquiry: number;
  responder: number;
  responder_name: string;
  message: string;
  is_internal: boolean;
  sent_via_email: boolean;
}

export interface NewsletterSubscriber extends BaseModel {
  email: string;
  name: string;
  is_active: boolean;
  confirmed_at: string | null;
  unsubscribed_at: string | null;
  ip_address: string | null;
}

// Auth types
export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
  is_active: boolean;
  date_joined: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  password_confirm: string;
  first_name: string;
  last_name: string;
}

// Form types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  enquiry_type: string;
  subject: string;
  message: string;
  website?: string; // honeypot
  recaptcha_token?: string;
}

export interface NewsletterFormData {
  email: string;
  name: string;
}

export interface CommentFormData {
  article: number;
  parent?: number;
  name: string;
  email: string;
  website?: string; // honeypot
  content: string;
}

// API Error types
export interface ApiError {
  detail?: string;
  non_field_errors?: string[];
  [key: string]: string | string[] | undefined;
}

export interface ValidationError {
  [field: string]: string[];
}

// WhatsApp
export interface WhatsAppLink {
  url: string;
  text: string;
}

// Chatbot types
export type ConversationStatus = 'active' | 'waiting_human' | 'human_active' | 'closed' | 'archived';
export type MessageRole = 'user' | 'assistant' | 'human_agent' | 'system';
export type MessageType = 'text' | 'image' | 'file';

export interface MessageAttachment extends BaseModel {
  filename: string;
  file_size: number;
  mime_type: string;
  width?: number | null;
  height?: number | null;
  file_url: string;
  is_image: boolean;
}

export interface ChatMessage extends BaseModel {
  role: MessageRole;
  content: string;
  message_type?: MessageType;
  model_used?: string;
  tokens_used?: number;
  telegram_message_id?: string;
  metadata?: Record<string, any>;
  attachments?: MessageAttachment[];
}

export interface ConversationListItem extends BaseModel {
  id: string;
  session_id: string;
  status: ConversationStatus;
  visitor_ip?: string;
  telegram_chat_id?: string;
  telegram_message_id?: string;
  human_agent_joined_at?: string | null;
  closed_at?: string | null;
  last_message?: {
    role: MessageRole;
    content: string;
    message_type?: MessageType;
    created_at: string;
  } | null;
  messages_count: number;
}

export interface ConversationDetail extends ConversationListItem {
  visitor_user_agent?: string;
  visitor_referrer?: string;
  metadata?: Record<string, any>;
  messages: ChatMessage[];
}

export interface ConversationCreateData {
  session_id: string;
  visitor_ip?: string;
  visitor_user_agent?: string;
  visitor_referrer?: string;
}

export interface SendMessageData {
  content: string;
  role?: MessageRole;
  attachments?: File[];
}

export interface SendMessageResponse {
  user_message: ChatMessage;
  ai_message: ChatMessage | null;
  conversation_status: ConversationStatus;
  quick_replies: string[];
}

export interface HumanSupportRequestData {
  reason?: string;
}

export interface HumanSupportResponse {
  message: string;
  conversation_status: ConversationStatus;
  system_message: ChatMessage;
}

export interface ChatbotSettings {
  welcome_message: string;
  quick_replies: string[];
}

export interface ChatbotState {
  isOpen: boolean;
  isMinimized: boolean;
  conversation: ConversationDetail | null;
  sessionId: string;
  isLoading: boolean;
  isTyping: boolean;
  error: string | null;
  unreadCount: number;
}