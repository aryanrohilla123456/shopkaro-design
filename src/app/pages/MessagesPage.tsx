import { useState } from 'react';
import { Search, Send, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { ScrollArea } from '../components/ui/scroll-area';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockMessages } from '../data/mockData';

interface Conversation {
  id: string;
  name: string;
  avatar?: string;
  lastMessage: string;
  timestamp: Date;
  unread: boolean;
  productTitle?: string;
}

export function MessagesPage({ onNavigate, productId }: { onNavigate: (page: string) => void; productId?: string }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');

  // Group messages into conversations
  const conversations: Conversation[] = mockMessages.map(msg => ({
    id: msg.senderId,
    name: msg.senderName,
    avatar: msg.senderAvatar,
    lastMessage: msg.content,
    timestamp: msg.timestamp,
    unread: !msg.read,
    productTitle: msg.productTitle
  }));

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    // Mock send - replace with actual API call
    setMessageText('');
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="mb-4">Please login to view messages</p>
        <Button onClick={() => onNavigate('login')}>Login</Button>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)]">
      <Card className="h-full">
        <div className="grid grid-cols-1 md:grid-cols-3 h-full">
          {/* Conversations List */}
          <div className={`border-r ${selectedConversation ? 'hidden md:block' : ''}`}>
            <div className="p-4 border-b">
              <h2 className="mb-4">{t('messages')}</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search conversations..."
                  className="pl-9"
                />
              </div>
            </div>
            <ScrollArea className="h-[calc(100%-8rem)]">
              <div className="divide-y">
                {filteredConversations.map((conv) => (
                  <div
                    key={conv.id}
                    className={`p-4 cursor-pointer hover:bg-secondary/50 transition-colors ${
                      selectedConversation === conv.id ? 'bg-secondary' : ''
                    }`}
                    onClick={() => setSelectedConversation(conv.id)}
                  >
                    <div className="flex gap-3">
                      <Avatar>
                        <AvatarImage src={conv.avatar} />
                        <AvatarFallback>{conv.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium truncate">{conv.name}</p>
                          {conv.unread && (
                            <Badge variant="default" className="ml-2">New</Badge>
                          )}
                        </div>
                        {conv.productTitle && (
                          <p className="text-xs text-muted-foreground truncate mb-1">
                            Re: {conv.productTitle}
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground truncate">
                          {conv.lastMessage}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {conv.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className={`col-span-2 flex flex-col ${!selectedConversation ? 'hidden md:flex' : ''}`}>
            {selectedConv ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    onClick={() => setSelectedConversation(null)}
                  >
                    <ArrowLeft className="size-4" />
                  </Button>
                  <Avatar>
                    <AvatarImage src={selectedConv.avatar} />
                    <AvatarFallback>{selectedConv.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">{selectedConv.name}</p>
                    {selectedConv.productTitle && (
                      <p className="text-sm text-muted-foreground">
                        Re: {selectedConv.productTitle}
                      </p>
                    )}
                  </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <Avatar className="size-8">
                        <AvatarImage src={selectedConv.avatar} />
                        <AvatarFallback>{selectedConv.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-secondary rounded-lg p-3 max-w-md">
                          <p>{selectedConv.lastMessage}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {selectedConv.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 justify-end">
                      <div className="flex-1 flex flex-col items-end">
                        <div className="bg-primary text-primary-foreground rounded-lg p-3 max-w-md">
                          <p>Thank you for your interest! Yes, it's still available.</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          Just now
                        </p>
                      </div>
                      <Avatar className="size-8">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback>{user?.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Textarea
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Type a message..."
                      className="min-h-[60px] max-h-[120px]"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <Button onClick={handleSendMessage}>
                      <Send className="size-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                <p>Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
