import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Paper, TextField, Button, List, ListItem, ListItemText, Divider } from '@mui/material';
import { useSocket } from '../context/SocketContext';
import { AuthContext } from '../context/AuthContext';
import { ClassContext } from '../context/ClassContext';
import SendIcon from '@mui/icons-material/Send';
import { useContext } from 'react';
import api from '../services/api';

const LiveChat = () => {
    const socket = useSocket();
    const { user } = useContext(AuthContext);
    const { activeClass } = useContext(ClassContext);
    const [messages, setMessages] = useState([]);
    const [messageDraft, setMessageDraft] = useState('');
    const roomId = activeClass?._id;
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if(!socket || !roomId) return;
        setMessages([]); // Clear messages when switching rooms
        socket.emit('joinClassRoom', roomId);

        const fetchMessages = async () => {
            try {
                const res = await api.get(`/chat/${roomId}`);
                if (res.data.success) {
                    setMessages(res.data.data);
                }
            } catch (err) {
                console.error("Failed to fetch chat history", err);
            }
        };
        fetchMessages();

        socket.on('newMessage', (data) => {
            if (data.roomId === roomId) {
                setMessages(prev => [...prev, data]);
            }
        });

        return () => socket.off('newMessage');
    }, [socket, roomId]);

    const handleSend = (e) => {
        e.preventDefault();
        if(!messageDraft.trim()) return;

        const payload = {
            roomId,
            senderId: user?._id,
            sender: user?.fullName || 'Me',

            message: messageDraft,
            timestamp: new Date().toLocaleTimeString()
        };

        socket.emit('sendMessage', payload);
        setMessageDraft('');
    }

    if (!activeClass) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <Typography variant="h5" color="text.secondary">Please select or join a class to chat.</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ maxWidth: 800, margin: '0 auto', height: '80vh', display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 500 }}>Live Chat - {activeClass.name}</Typography>
            
            <Paper elevation={1} sx={{ flexGrow: 1, p: 2, mb: 2, overflowY: 'auto', backgroundColor: 'background.default' }}>
                <List>
                    {messages.length === 0 && <Typography align="center" color="text.secondary" sx={{ mt: 5 }}>No messages yet. Say hello!</Typography>}
                    {messages.map((msg, idx) => (
                        <ListItem key={idx} sx={{ 
                            flexDirection: 'column', 
                            alignItems: msg.sender === user?.fullName ? 'flex-end' : 'flex-start' 
                        }}>
                            <Box sx={{ 
                                    backgroundColor: msg.sender === user?.fullName ? 'rgba(144, 202, 249, 0.16)' : 'background.paper', 
                                    p: 1.5, 
                                    borderRadius: 2, 
                                    border: 1, borderColor: 'divider',
                                    maxWidth: '70%'
                                }}>
                                <Typography variant="body1">{msg.message}</Typography>
                                <Typography variant="caption" color="text.secondary">{msg.sender} at {msg.timestamp}</Typography>
                            </Box>
                        </ListItem>
                    ))}
                    <div ref={messagesEndRef} />
                </List>
            </Paper>

            <Paper elevation={1} sx={{ p: 2, display: 'flex', gap: 1 }}>
                <TextField 
                    fullWidth 
                    size="small" 
                    placeholder="Type your message..." 
                    value={messageDraft}
                    onChange={(e) => setMessageDraft(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' ? handleSend(e) : null}
                />
                <Button variant="contained" endIcon={<SendIcon />} onClick={handleSend}>Send</Button>
            </Paper>
        </Box>
    )
}

export default LiveChat;
