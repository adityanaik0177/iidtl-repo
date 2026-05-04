import React, { useState, useEffect, useContext } from 'react';
import { Box, Typography, Paper, Button, TextField, FormControlLabel, Switch, CircularProgress, Grid, List, ListItem, ListItemText, IconButton, InputAdornment } from '@mui/material';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import DownloadIcon from '@mui/icons-material/Download';
import SearchIcon from '@mui/icons-material/Search';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { ClassContext } from '../context/ClassContext';

const Materials = () => {
    const { user } = useContext(AuthContext);
    const { activeClass } = useContext(ClassContext);
    
    const [file, setFile] = useState(null);
    const [title, setTitle] = useState('');
    const [isSensitive, setIsSensitive] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadedItem, setUploadedItem] = useState(null);

    const [materials, setMaterials] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchMaterials = async () => {
        if (!activeClass) return;
        try {
            const res = await api.get(`/materials/class/${activeClass._id}`);
            if (res.data.success) {
                setMaterials(res.data.data);
            }
        } catch (error) {
            console.error("Failed to fetch materials", error);
        }
    };

    useEffect(() => {
        fetchMaterials();
    }, [activeClass]);

    const handleUpload = async (e) => {
        e.preventDefault();
        if(!file) return alert("Select a file first.");
        if(!activeClass) return alert("Select a class first.");

        const formData = new FormData();
        formData.append('file', file);
        formData.append('title', title);
        formData.append('classId', activeClass._id);
        formData.append('isSensitive', isSensitive);

        setIsUploading(true);
        try {
            const res = await api.post('/materials', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if(res.data.success) {
                setUploadedItem(res.data.data);
                alert("File uploaded successfully.");
                setFile(null); setTitle('');
                fetchMaterials(); // refresh list
            }
        } catch (error) {
            console.error(error);
            alert("Upload failed.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleDownload = async (itemId) => {
        try {
            const res = await api.get(`/materials/${itemId}/url`);
            if(res.data.success) {
                window.open(res.data.url, '_blank');
            }
        } catch (error) {
            console.error(error);
        }
    }

    const filteredMaterials = materials.filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!activeClass) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <Typography variant="h5" color="text.secondary">Please select or join a class from the Class Manager.</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 500 }}>Study Materials Repository - {activeClass.name}</Typography>
            
            <Grid container spacing={4}>
                {/* Sidebar: List of Materials */}
                <Grid item xs={12} md={5}>
                    <Paper elevation={1} sx={{ p: 3, borderRadius: 2, height: '100%' }}>
                        <Typography variant="h6" gutterBottom>Uploaded Materials</Typography>
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search materials..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            sx={{ mb: 2 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <List sx={{ maxHeight: '60vh', overflow: 'auto' }}>
                            {filteredMaterials.length === 0 ? (
                                <Typography color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>No materials found.</Typography>
                            ) : (
                                filteredMaterials.map(m => (
                                    <Paper key={m._id} elevation={0} sx={{ mb: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                                        <ListItem
                                            secondaryAction={
                                                <IconButton edge="end" color="primary" onClick={() => handleDownload(m._id)}>
                                                    <DownloadIcon />
                                                </IconButton>
                                            }
                                        >
                                            <ListItemText 
                                                primary={<Typography fontWeight="bold">{m.title}</Typography>}
                                                secondary={new Date(m.createdAt).toLocaleDateString()}
                                            />
                                        </ListItem>
                                    </Paper>
                                ))
                            )}
                        </List>
                    </Paper>
                </Grid>

                {/* Upload Section (Teacher/Admin only) */}
                <Grid item xs={12} md={7}>
                    {(user?.role === 'Teacher' || user?.role === 'Admin') ? (
                        <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
                            <Typography variant="h6" gutterBottom>Upload Document</Typography>
                            <form onSubmit={handleUpload}>
                                <TextField 
                                    fullWidth 
                                    label="Material Title" 
                                    value={title} 
                                    onChange={(e)=>setTitle(e.target.value)} 
                                    sx={{ mb: 3, mt: 1 }} 
                                    required 
                                />
                                
                                <Box sx={{ mb: 3, p: 2, border: 1, borderStyle: 'dashed', borderColor: 'divider', borderRadius: 1 }}>
                                    <Button variant="outlined" component="label" startIcon={<FileUploadIcon />}>
                                        Select File
                                        <input type="file" hidden onChange={(e)=>setFile(e.target.files[0])} />
                                    </Button>
                                    {file && <Typography variant="body2" sx={{ mt: 1 }}>{file.name}</Typography>}
                                </Box>

                                <FormControlLabel 
                                    control={<Switch checked={isSensitive} onChange={(e)=>setIsSensitive(e.target.checked)} color="primary" />} 
                                    label="Mark as Sensitive (Requires AWS S3 Signed URL to fetch)" 
                                    sx={{ mb: 3, display: 'block' }}
                                />

                                <Button type="submit" variant="contained" color="primary" fullWidth disabled={isUploading}>
                                    {isUploading ? <CircularProgress size={24} /> : 'Secure Upload'}
                                </Button>
                            </form>

                            {uploadedItem && (
                                <Box sx={{ mt: 4, p: 2, backgroundColor: 'rgba(102, 187, 106, 0.1)', borderRadius: 2 }}>
                                    <Typography variant="subtitle1" fontWeight="bold" color="success.main">Success! Document Uploaded.</Typography>
                                </Box>
                            )}
                        </Paper>
                    ) : (
                        <Paper elevation={1} sx={{ p: 4, borderRadius: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                            <Typography color="text.secondary" variant="h6">Select a material from the list to download it.</Typography>
                        </Paper>
                    )}
                </Grid>
            </Grid>
        </Box>
    );
};

export default Materials;
