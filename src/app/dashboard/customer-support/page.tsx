'use client';

import { useState, useEffect, useRef } from 'react';
import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Input/Input';
import { Badge } from '@/components/ui/Badge/Badge';
import { MessageCircle, Book, HelpCircle, Mail, Search, Plus, Clock, CheckCircle, XCircle, AlertCircle, ArrowUpDown } from 'lucide-react';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';
import { Modal } from '@/components/ui/Modal/Modal';
import { format } from 'date-fns';

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  updatedAt: Date;
  customer: string;
  assignedTo?: string;
}

// Mock tickets data
const mockTickets: Ticket[] = [
  {
    id: 'TKT-001',
    title: 'QR Code generation not working',
    description: 'Unable to generate QR codes for new assets',
    status: 'open',
    priority: 'high',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    customer: 'customer@example.com',
  },
  {
    id: 'TKT-002',
    title: 'API rate limit exceeded',
    description: 'Receiving 429 errors when making API calls',
    status: 'in-progress',
    priority: 'medium',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    customer: 'partner@example.com',
    assignedTo: 'Support Agent 1',
  },
  {
    id: 'TKT-003',
    title: 'Asset tracking map not loading',
    description: 'Geo-location map shows blank screen',
    status: 'resolved',
    priority: 'high',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    customer: 'user@example.com',
    assignedTo: 'Support Agent 2',
  },
  {
    id: 'TKT-004',
    title: 'Question about API authentication',
    description: 'How to set up API keys for integration?',
    status: 'closed',
    priority: 'low',
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 36 * 60 * 60 * 1000),
    customer: 'dev@example.com',
    assignedTo: 'Support Agent 1',
  },
];

export default function CustomerSupportDashboard() {
  const [tickets] = useState<Ticket[]>(mockTickets);
  const [filterStatus, setFilterStatus] = useState<'all' | Ticket['status']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'created' | 'updated' | 'priority' | 'status'>('created');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'chat' | 'docs' | 'faq' | null>(null);
  const [chatMessages, setChatMessages] = useState<Array<{ id: string; sender: 'user' | 'agent'; message: string; timestamp: Date }>>([
    {
      id: '1',
      sender: 'agent',
      message: 'Hello! How can I help you today?',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const filteredTickets = tickets.filter(ticket => {
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    const matchesSearch = searchQuery === '' || 
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.customer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const sortedTickets = [...filteredTickets].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'created':
        comparison = a.createdAt.getTime() - b.createdAt.getTime();
        break;
      case 'updated':
        comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
        break;
      case 'priority':
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
        break;
      case 'status':
        const statusOrder = { open: 1, 'in-progress': 2, resolved: 3, closed: 4 };
        comparison = statusOrder[a.status] - statusOrder[b.status];
        break;
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const handleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleViewTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('qr') || lowerMessage.includes('code')) {
      return 'To generate a QR code, go to the QR Generator section in the Partner Dashboard. You can enter an Asset ID or use the "Generate Dummy Code" button for testing.';
    } else if (lowerMessage.includes('track') || lowerMessage.includes('asset')) {
      return 'Asset tracking works automatically when QR codes are scanned. Each scan records the location, timestamp, and device information. You can view the complete journey on the geo-location map in the Assets section.';
    } else if (lowerMessage.includes('api') || lowerMessage.includes('integration')) {
      return 'API access is available through API keys. You can find the API documentation in the Documentation section. Contact support to get your API credentials.';
    } else if (lowerMessage.includes('trust') || lowerMessage.includes('score')) {
      return 'The trust score measures API reliability based on successful scans and verification results. A higher score indicates better system performance.';
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return 'I\'m here to help! You can ask me about QR code generation, asset tracking, API integration, or check the FAQ section for common questions.';
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return 'Hello! I\'m your support assistant. How can I help you today?';
    } else {
      return 'Thank you for your message. I can help you with QR code generation, asset tracking, API integration, and more. Feel free to ask specific questions or check the FAQ section for detailed answers.';
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user' as const,
      message: chatInput,
      timestamp: new Date(),
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        sender: 'agent' as const,
        message: getBotResponse(chatInput),
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleChatKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getStatusIcon = (status: Ticket['status']) => {
    switch (status) {
      case 'open':
        return <AlertCircle className="text-yellow-400" size={16} />;
      case 'in-progress':
        return <Clock className="text-blue-400" size={16} />;
      case 'resolved':
        return <CheckCircle className="text-green-400" size={16} />;
      case 'closed':
        return <XCircle className="text-gray-400" size={16} />;
    }
  };

  const getStatusBadge = (status: Ticket['status']) => {
    switch (status) {
      case 'open':
        return <Badge variant="warning">Open</Badge>;
      case 'in-progress':
        return <Badge variant="primary">In Progress</Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
      case 'closed':
        return <Badge variant="default">Closed</Badge>;
    }
  };

  const getPriorityBadge = (priority: Ticket['priority']) => {
    switch (priority) {
      case 'urgent':
        return <Badge variant="error">Urgent</Badge>;
      case 'high':
        return <Badge variant="error">High</Badge>;
      case 'medium':
        return <Badge variant="warning">Medium</Badge>;
      case 'low':
        return <Badge variant="default">Low</Badge>;
    }
  };

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-heading font-bold mb-2">Customer Support</h1>
                <p className="text-text-muted">Help and support resources</p>
              </div>
              <Button>
                <Plus className="mr-2" size={18} />
                New Ticket
              </Button>
            </div>

            {/* Support Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card 
                className="hover:border-primary transition-colors cursor-pointer"
                onClick={() => setActiveSection('chat')}
              >
                <CardContent className="flex flex-col items-center text-center p-6">
                  <MessageCircle className="text-primary mb-4" size={32} />
                  <h3 className="font-heading font-bold mb-2">Live Chat</h3>
                  <p className="text-sm text-text-muted mb-4">Chat with our support team</p>
                  <Button size="sm" variant="outline">Start Chat</Button>
                </CardContent>
              </Card>

              <Card 
                className="hover:border-primary transition-colors cursor-pointer"
                onClick={() => setActiveSection('docs')}
              >
                <CardContent className="flex flex-col items-center text-center p-6">
                  <Book className="text-primary mb-4" size={32} />
                  <h3 className="font-heading font-bold mb-2">Documentation</h3>
                  <p className="text-sm text-text-muted mb-4">Browse guides and API docs</p>
                  <Button size="sm" variant="outline">View Docs</Button>
                </CardContent>
              </Card>

              <Card 
                className="hover:border-primary transition-colors cursor-pointer"
                onClick={() => setActiveSection('faq')}
              >
                <CardContent className="flex flex-col items-center text-center p-6">
                  <HelpCircle className="text-primary mb-4" size={32} />
                  <h3 className="font-heading font-bold mb-2">FAQ</h3>
                  <p className="text-sm text-text-muted mb-4">Find answers to common questions</p>
                  <Button size="sm" variant="outline">View FAQ</Button>
                </CardContent>
              </Card>

              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardContent className="flex flex-col items-center text-center p-6">
                  <Mail className="text-primary mb-4" size={32} />
                  <h3 className="font-heading font-bold mb-2">Email Support</h3>
                  <p className="text-sm text-text-muted mb-4">Send us an email</p>
                  <Button size="sm" variant="outline">Contact</Button>
                </CardContent>
              </Card>
            </div>

            {/* Live Chat Section */}
            {activeSection === 'chat' && (
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <CardTitle>Live Chat Support</CardTitle>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setActiveSection(null)}>
                      Close
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-bg-dark border border-border rounded-lg p-4 h-96 overflow-y-auto space-y-4">
                      {chatMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}
                        >
                          {msg.sender === 'agent' && (
                            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-primary text-sm font-bold">S</span>
                            </div>
                          )}
                          <div className={`flex-1 ${msg.sender === 'user' ? 'text-right max-w-[80%]' : ''}`}>
                            <div className={`flex items-center gap-2 mb-1 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                              {msg.sender === 'user' && (
                                <>
                                  <span className="text-xs text-text-muted">{format(msg.timestamp, 'HH:mm')}</span>
                                  <span className="text-sm font-medium text-text-main">You</span>
                                </>
                              )}
                              {msg.sender === 'agent' && (
                                <>
                                  <span className="text-sm font-medium text-text-main">Support Agent</span>
                                  <span className="text-xs text-text-muted">{format(msg.timestamp, 'HH:mm')}</span>
                                </>
                              )}
                            </div>
                            <p
                              className={`text-sm p-3 rounded-lg ${
                                msg.sender === 'user'
                                  ? 'text-text-main bg-primary/20 inline-block'
                                  : 'text-text-muted bg-bg-card'
                              }`}
                            >
                              {msg.message}
                            </p>
                          </div>
                          {msg.sender === 'user' && (
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-bg-dark text-sm font-bold">Y</span>
                            </div>
                          )}
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                            <span className="text-primary text-sm font-bold">S</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-text-main">Support Agent</span>
                              <span className="text-xs text-text-muted">typing...</span>
                            </div>
                            <div className="flex gap-1 bg-bg-card p-3 rounded-lg w-fit">
                              <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                              <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                              <div className="w-2 h-2 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Type your message..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyPress={handleChatKeyPress}
                        className="flex-1"
                      />
                      <Button onClick={handleSendMessage} disabled={!chatInput.trim() || isTyping}>
                        Send
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Documentation Section */}
            {activeSection === 'docs' && (
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Documentation</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setActiveSection(null)}>
                      Close
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <a href="#" className="p-4 bg-bg-dark border border-border rounded-lg hover:border-primary transition-colors">
                        <h4 className="font-medium text-text-main mb-2">Getting Started</h4>
                        <p className="text-sm text-text-muted mb-3">Learn the basics of Ki8.io and how to generate your first QR code.</p>
                        <span className="text-xs text-primary">Read more →</span>
                      </a>
                      <a href="#" className="p-4 bg-bg-dark border border-border rounded-lg hover:border-primary transition-colors">
                        <h4 className="font-medium text-text-main mb-2">API Reference</h4>
                        <p className="text-sm text-text-muted mb-3">Complete API documentation for code generation, decoding, and verification.</p>
                        <span className="text-xs text-primary">Read more →</span>
                      </a>
                      <a href="#" className="p-4 bg-bg-dark border border-border rounded-lg hover:border-primary transition-colors">
                        <h4 className="font-medium text-text-main mb-2">Asset Tracking</h4>
                        <p className="text-sm text-text-muted mb-3">Guide on how to track assets and view geo-location data.</p>
                        <span className="text-xs text-primary">Read more →</span>
                      </a>
                      <a href="#" className="p-4 bg-bg-dark border border-border rounded-lg hover:border-primary transition-colors">
                        <h4 className="font-medium text-text-main mb-2">Integration Guide</h4>
                        <p className="text-sm text-text-muted mb-3">Step-by-step guide to integrate Ki8.io APIs into your application.</p>
                        <span className="text-xs text-primary">Read more →</span>
                      </a>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <h4 className="font-medium text-text-main mb-3">Quick Links</h4>
                      <div className="flex flex-wrap gap-2">
                        <Button variant="outline" size="sm">Authentication</Button>
                        <Button variant="outline" size="sm">QR Generation</Button>
                        <Button variant="outline" size="sm">Scan Tracking</Button>
                        <Button variant="outline" size="sm">Error Handling</Button>
                        <Button variant="outline" size="sm">Best Practices</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* FAQ Section */}
            {activeSection === 'faq' && (
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Frequently Asked Questions</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setActiveSection(null)}>
                      Close
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-4 bg-bg-dark border border-border rounded-lg">
                        <h4 className="font-medium text-text-main mb-2">How do I generate a QR code?</h4>
                        <p className="text-sm text-text-muted">
                          You can generate QR codes using the QR Generator in the Partner Dashboard. Simply enter an Asset ID or custom payload and click &quot;Generate QR Code&quot;. You can also use the &quot;Generate Dummy Code&quot; button for testing.
                        </p>
                      </div>
                      <div className="p-4 bg-bg-dark border border-border rounded-lg">
                        <h4 className="font-medium text-text-main mb-2">How does asset tracking work?</h4>
                        <p className="text-sm text-text-muted">
                          When a QR code is scanned, the system records the scan location, timestamp, and device information. You can view the complete journey of an asset on the geo-location map in the Assets section.
                        </p>
                      </div>
                      <div className="p-4 bg-bg-dark border border-border rounded-lg">
                        <h4 className="font-medium text-text-main mb-2">What is the API trust score?</h4>
                        <p className="text-sm text-text-muted">
                          The trust score is a metric that measures the reliability of API requests. It&apos;s calculated based on successful scans, verification results, and system performance. A higher score indicates better reliability.
                        </p>
                      </div>
                      <div className="p-4 bg-bg-dark border border-border rounded-lg">
                        <h4 className="font-medium text-text-main mb-2">How do I get API access?</h4>
                        <p className="text-sm text-text-muted">
                          API access is available through API keys. Contact support to get your API credentials and start integrating Ki8.io into your application.
                        </p>
                      </div>
                      <div className="p-4 bg-bg-dark border border-border rounded-lg">
                        <h4 className="font-medium text-text-main mb-2">Can I track multiple assets?</h4>
                        <p className="text-sm text-text-muted">
                          Yes! You can generate QR codes for multiple assets and track them all from the Assets dashboard. Each asset will have its own journey map and scan history.
                        </p>
                      </div>
                      <div className="p-4 bg-bg-dark border border-border rounded-lg">
                        <h4 className="font-medium text-text-main mb-2">What formats are supported for QR codes?</h4>
                        <p className="text-sm text-text-muted">
                          Ki8.io supports multiple output formats including PNG and SVG. You can download QR codes in your preferred format from the QR Generator.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Customer Tickets */}
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <CardTitle>Customer Tickets</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant={filterStatus === 'all' ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setFilterStatus('all')}
                    >
                      All ({tickets.length})
                    </Button>
                    <Button
                      variant={filterStatus === 'open' ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setFilterStatus('open')}
                    >
                      Open ({tickets.filter(t => t.status === 'open').length})
                    </Button>
                    <Button
                      variant={filterStatus === 'in-progress' ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setFilterStatus('in-progress')}
                    >
                      In Progress ({tickets.filter(t => t.status === 'in-progress').length})
                    </Button>
                    <Button
                      variant={filterStatus === 'resolved' ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setFilterStatus('resolved')}
                    >
                      Resolved ({tickets.filter(t => t.status === 'resolved').length})
                    </Button>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Input
                    placeholder="Search tickets by ID, title, or customer..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button variant="outline">
                    <Search size={18} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {sortedTickets.length === 0 ? (
                  <div className="text-center py-8 text-text-muted">
                    No tickets found matching your criteria
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            <button
                              onClick={() => handleSort('status')}
                              className="flex items-center gap-2 hover:text-text-main transition-colors"
                            >
                              Status
                              {sortBy === 'status' ? (
                                <span className="text-primary">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                              ) : (
                                <ArrowUpDown size={14} className="text-text-muted" />
                              )}
                            </button>
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            Ticket ID
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            Title & Description
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            <button
                              onClick={() => handleSort('priority')}
                              className="flex items-center gap-2 hover:text-text-main transition-colors"
                            >
                              Priority
                              {sortBy === 'priority' ? (
                                <span className="text-primary">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                              ) : (
                                <ArrowUpDown size={14} className="text-text-muted" />
                              )}
                            </button>
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            Customer
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            Assigned To
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            <button
                              onClick={() => handleSort('created')}
                              className="flex items-center gap-2 hover:text-text-main transition-colors"
                            >
                              Created
                              {sortBy === 'created' ? (
                                <span className="text-primary">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                              ) : (
                                <ArrowUpDown size={14} className="text-text-muted" />
                              )}
                            </button>
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            <button
                              onClick={() => handleSort('updated')}
                              className="flex items-center gap-2 hover:text-text-main transition-colors"
                            >
                              Last Updated
                              {sortBy === 'updated' ? (
                                <span className="text-primary">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                              ) : (
                                <ArrowUpDown size={14} className="text-text-muted" />
                              )}
                            </button>
                          </th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedTickets.map((ticket) => (
                          <tr
                            key={ticket.id}
                            className="border-b border-border hover:bg-bg-dark transition-colors"
                          >
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(ticket.status)}
                                {getStatusBadge(ticket.status)}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span className="font-mono text-sm text-text-main">{ticket.id}</span>
                            </td>
                            <td className="py-4 px-4">
                              <div>
                                <div className="font-medium text-text-main mb-1">{ticket.title}</div>
                                <div className="text-xs text-text-muted line-clamp-1 max-w-xs">
                                  {ticket.description}
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              {getPriorityBadge(ticket.priority)}
                            </td>
                            <td className="py-4 px-4">
                              <span className="text-sm text-text-main">{ticket.customer}</span>
                            </td>
                            <td className="py-4 px-4">
                              <span className="text-sm text-text-muted">
                                {ticket.assignedTo || 'Unassigned'}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <span className="text-sm text-text-muted">
                                {format(ticket.createdAt, 'MMM d, yyyy')}
                              </span>
                              <div className="text-xs text-text-muted">
                                {format(ticket.createdAt, 'HH:mm')}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span className="text-sm text-text-muted">
                                {format(ticket.updatedAt, 'MMM d, yyyy')}
                              </span>
                              <div className="text-xs text-text-muted">
                                {format(ticket.updatedAt, 'HH:mm')}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleViewTicket(ticket)}
                              >
                                View
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Search Support */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Search Support</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Input
                    placeholder="Search for help articles, guides, or FAQs..."
                    className="flex-1"
                  />
                  <Button>
                    <Search className="mr-2" size={18} />
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a href="#" className="p-4 bg-bg-dark border border-border rounded-lg hover:border-primary transition-colors">
                    <h4 className="font-medium text-text-main mb-1">Getting Started Guide</h4>
                    <p className="text-sm text-text-muted">Learn how to use Ki8.io</p>
                  </a>
                  <a href="#" className="p-4 bg-bg-dark border border-border rounded-lg hover:border-primary transition-colors">
                    <h4 className="font-medium text-text-main mb-1">API Reference</h4>
                    <p className="text-sm text-text-muted">Complete API documentation</p>
                  </a>
                  <a href="#" className="p-4 bg-bg-dark border border-border rounded-lg hover:border-primary transition-colors">
                    <h4 className="font-medium text-text-main mb-1">Troubleshooting</h4>
                    <p className="text-sm text-text-muted">Common issues and solutions</p>
                  </a>
                  <a href="#" className="p-4 bg-bg-dark border border-border rounded-lg hover:border-primary transition-colors">
                    <h4 className="font-medium text-text-main mb-1">Contact Support</h4>
                    <p className="text-sm text-text-muted">Get help from our team</p>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {/* Ticket Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTicket(null);
        }}
        title={selectedTicket ? `Ticket ${selectedTicket.id}` : 'Ticket Details'}
        size="lg"
      >
        {selectedTicket && (
          <div className="space-y-6">
            {/* Ticket Header */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-heading font-bold text-text-main mb-2">
                  {selectedTicket.title}
                </h3>
                <p className="text-text-muted">{selectedTicket.description}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                {getStatusBadge(selectedTicket.status)}
                {getPriorityBadge(selectedTicket.priority)}
              </div>
            </div>

            {/* Ticket Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <label className="text-sm font-medium text-text-muted mb-1 block">Ticket ID</label>
                <p className="text-text-main font-mono">{selectedTicket.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-muted mb-1 block">Status</label>
                <div className="flex items-center gap-2">
                  {getStatusIcon(selectedTicket.status)}
                  {getStatusBadge(selectedTicket.status)}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-text-muted mb-1 block">Priority</label>
                {getPriorityBadge(selectedTicket.priority)}
              </div>
              <div>
                <label className="text-sm font-medium text-text-muted mb-1 block">Customer</label>
                <p className="text-text-main">{selectedTicket.customer}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-muted mb-1 block">Assigned To</label>
                <p className="text-text-main">
                  {selectedTicket.assignedTo || <span className="text-text-muted">Unassigned</span>}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-muted mb-1 block">Created</label>
                <p className="text-text-main">
                  {format(selectedTicket.createdAt, 'MMM d, yyyy HH:mm:ss')}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-text-muted mb-1 block">Last Updated</label>
                <p className="text-text-main">
                  {format(selectedTicket.updatedAt, 'MMM d, yyyy HH:mm:ss')}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-border">
              <Button variant="primary" className="flex-1">
                Update Status
              </Button>
              <Button variant="outline" className="flex-1">
                Assign Agent
              </Button>
              <Button variant="outline">
                Reply
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </ErrorBoundary>
  );
}
