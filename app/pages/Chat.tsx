// /* eslint-disable react-hooks/exhaustive-deps */
// import { useState, useRef, useEffect } from 'react';
// import { useSearchParams } from 'next/navigation';
// import { Send, Search, MoreVertical, Phone, Video } from 'lucide-react';
// import { Button } from '../components/ui/button';
// import { Input } from '../components/ui/input';
// import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
// import { Card } from '../components/ui/card';
// import { ScrollArea } from '../components/ui/scroll-area';
// // import { Separator } from '../components/ui/separator';
// import { Badge } from '../components/ui/badge';
// import { mockConversations, mockMessages } from '../data/mockData';
// import { format } from 'date-fns';
// import { fr } from 'date-fns/locale';

// export default function Chat() {
//   const searchParams = useSearchParams();
//   const openConversationId = searchParams.get('id');
  
//   const [selectedConversation, setSelectedConversation] = useState(
//     openConversationId ? mockConversations.find(c => c.participant.id === openConversationId)?.id || mockConversations[0]?.id : mockConversations[0]?.id
//   );
//   const [messageInput, setMessageInput] = useState('');
//   const [searchQuery, setSearchQuery] = useState('');
//   const messagesEndRef = useRef<HTMLDivElement>(null);

//   const currentConversation = mockConversations.find(c => c.id === selectedConversation);
//   const messages = selectedConversation ? mockMessages[selectedConversation] || [] : [];

//   const filteredConversations = mockConversations.filter(conv =>
//     conv.participant.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);

//   const handleSendMessage = () => {
//     if (!messageInput.trim()) return;
//     // Mock send message - in real app would update state/backend
//     setMessageInput('');
//   };

//   return (
//     <div className="h-[calc(100vh-4rem)] bg-gray-50">
//       <div className="container mx-auto h-full p-4">
//         <Card className="h-full overflow-hidden">
//           <div className="grid grid-cols-1 md:grid-cols-3 h-full">
//             {/* Conversations List */}
//             <div className="border-r flex flex-col h-full">
//               <div className="p-4 border-b">
//                 <h2 className="text-xl mb-4">Messages</h2>
//                 <div className="relative">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
//                   <Input
//                     placeholder="Rechercher..."
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     className="pl-10"
//                   />
//                 </div>
//               </div>
              
//               <ScrollArea className="flex-1">
//                 {filteredConversations.map((conversation) => (
//                   <button
//                     key={conversation.id}
//                     onClick={() => setSelectedConversation(conversation.id)}
//                     className={`w-full text-left p-4 hover:bg-gray-50 transition-colors border-b ${
//                       selectedConversation === conversation.id ? 'bg-blue-50' : ''
//                     }`}
//                   >
//                     <div className="flex items-start gap-3">
//                       <div className="relative">
//                         <Avatar>
//                           <AvatarImage src={conversation.participant.avatar} alt={conversation.participant.name} />
//                           <AvatarFallback>{conversation.participant.name[0]}</AvatarFallback>
//                         </Avatar>
//                         {conversation.unread > 0 && (
//                           <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-blue-600">
//                             {conversation.unread}
//                           </Badge>
//                         )}
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <div className="flex items-center justify-between mb-1">
//                           <span className="font-semibold truncate">
//                             {conversation.participant.name}
//                           </span>
//                           <span className="text-xs text-gray-500">
//                             {format(conversation.lastMessageTime, 'HH:mm', { locale: fr })}
//                           </span>
//                         </div>
//                         <p className={`text-sm truncate ${conversation.unread > 0 ? 'font-medium text-gray-900' : 'text-gray-600'}`}>
//                           {conversation.lastMessage}
//                         </p>
//                       </div>
//                     </div>
//                   </button>
//                 ))}
//               </ScrollArea>
//             </div>

//             {/* Chat Window */}
//             <div className="md:col-span-2 flex flex-col h-full">
//               {currentConversation ? (
//                 <>
//                   {/* Chat Header */}
//                   <div className="p-4 border-b flex items-center justify-between">
//                     <div className="flex items-center gap-3">
//                       <Avatar>
//                         <AvatarImage 
//                           src={currentConversation.participant.avatar} 
//                           alt={currentConversation.participant.name} 
//                         />
//                         <AvatarFallback>{currentConversation.participant.name[0]}</AvatarFallback>
//                       </Avatar>
//                       <div>
//                         <h3 className="font-semibold">{currentConversation.participant.name}</h3>
//                         <p className="text-sm text-gray-500">En ligne</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <Button variant="ghost" size="icon">
//                         <Phone className="h-5 w-5" />
//                       </Button>
//                       <Button variant="ghost" size="icon">
//                         <Video className="h-5 w-5" />
//                       </Button>
//                       <Button variant="ghost" size="icon">
//                         <MoreVertical className="h-5 w-5" />
//                       </Button>
//                     </div>
//                   </div>

//                   {/* Messages */}
//                   <ScrollArea className="flex-1 p-4">
//                     <div className="space-y-4">
//                       {messages.map((message) => {
//                         const isOwn = message.senderId === 'me';
//                         return (
//                           <div
//                             key={message.id}
//                             className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
//                           >
//                             <div className={`max-w-[70%] ${isOwn ? 'order-2' : 'order-1'}`}>
//                               <div
//                                 className={`rounded-lg p-3 ${
//                                   isOwn
//                                     ? 'bg-blue-600 text-white'
//                                     : 'bg-gray-100 text-gray-900'
//                                 }`}
//                               >
//                                 <p>{message.text}</p>
//                               </div>
//                               <p className={`text-xs text-gray-500 mt-1 ${isOwn ? 'text-right' : 'text-left'}`}>
//                                 {format(message.timestamp, 'HH:mm', { locale: fr })}
//                               </p>
//                             </div>
//                           </div>
//                         );
//                       })}
//                       <div ref={messagesEndRef} />
//                     </div>
//                   </ScrollArea>

//                   {/* Message Input */}
//                   <div className="p-4 border-t">
//                     <div className="flex gap-2">
//                       <Input
//                         placeholder="Tapez votre message..."
//                         value={messageInput}
//                         onChange={(e) => setMessageInput(e.target.value)}
//                         onKeyPress={(e) => {
//                           if (e.key === 'Enter') {
//                             handleSendMessage();
//                           }
//                         }}
//                       />
//                       <Button onClick={handleSendMessage}>
//                         <Send className="h-4 w-4" />
//                       </Button>
//                     </div>
//                   </div>
//                 </>
//               ) : (
//                 <div className="flex-1 flex items-center justify-center text-gray-500">
//                   <p>Sélectionnez une conversation pour commencer</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// }
