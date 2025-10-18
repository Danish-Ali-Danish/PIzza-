import React, { useState, useCallback, useRef } from 'react';
import type { GalleryImage, GalleryFolder } from '../../types';
import { mockGalleryImages, mockGalleryFolders } from '../../constants';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../ui/Toast';
import { useSearch } from '../../contexts/SearchContext';
import { TrashIcon, XIcon, UploadIcon, FolderIcon } from '../icons/IconCollection';

interface ImageGalleryViewProps {
  isSelectMode?: boolean;
  onSelect?: (image: GalleryImage) => void;
}

const ImageGalleryView: React.FC<ImageGalleryViewProps> = ({ isSelectMode = false, onSelect }) => {
    const [images, setImages] = useState<GalleryImage[]>(mockGalleryImages);
    const [folders, setFolders] = useState<GalleryFolder[]>(mockGalleryFolders);
    const [currentFolder, setCurrentFolder] = useState<GalleryFolder | null>(null);
    
    const [isUploadModalOpen, setUploadModalOpen] = useState(false);
    const [isLightboxOpen, setLightboxOpen] = useState(false);
    const [isCreateFolderModalOpen, setCreateFolderModalOpen] = useState(false);

    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
    const [newImage, setNewImage] = useState<{ file: File | null; preview: string | null; name: string, folderId: number | null }>({ file: null, preview: null, name: '', folderId: null });
    const [newFolderName, setNewFolderName] = useState('');

    const { hasPermission } = useAuth();
    const canManage = hasPermission('manageGallery');
    const { searchQuery } = useSearch();

    const breadcrumbs = currentFolder ? [currentFolder] : []; // simplified for one level

    const filteredFolders = folders.filter(folder => folder.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredImages = images.filter(image =>
        image.folderId === (currentFolder?.id || null) &&
        image.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleItemClick = (item: GalleryImage | GalleryFolder, type: 'image' | 'folder') => {
        if (type === 'folder') {
            setCurrentFolder(item as GalleryFolder);
        } else {
            if (isSelectMode && onSelect) {
                onSelect(item as GalleryImage);
            } else {
                setSelectedImage(item as GalleryImage);
                setLightboxOpen(true);
            }
        }
    };
    
    // ... modal handlers ...
    const handleDelete = (id: number) => {
        setImages(currentImages => currentImages.filter(img => img.id !== id));
        toast.show('🖼️ Image deleted successfully!');
    };
    
    const handleCloseUploadModal = () => {
        setUploadModalOpen(false);
        setNewImage({ file: null, preview: null, name: '', folderId: currentFolder?.id || null });
    };

    const handleCreateFolder = () => {
        if (!newFolderName) return;
        const newFolder: GalleryFolder = { id: Date.now(), name: newFolderName };
        setFolders(prev => [...prev, newFolder]);
        setCreateFolderModalOpen(false);
        setNewFolderName('');
        toast.show('📁 Folder created!');
    };

    // File handling
    const fileInputRef = useRef<HTMLInputElement>(null);
    const onDrop = useCallback((acceptedFiles: FileList) => {
        const file = acceptedFiles[0];
        if (file) {
            const preview = URL.createObjectURL(file);
            setNewImage(prev => ({ ...prev, file, preview, name: file.name.split('.')[0] }));
        }
    }, []);

    const handleDrop = (e: React.DragEvent) => { e.preventDefault(); onDrop(e.dataTransfer.files); };
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files) { onDrop(e.target.files); }};
    
    const handleUpload = () => {
        if (!newImage.file || !newImage.name) {
            toast.show('Please provide an image and a name.', 'error');
            return;
        }
        const newGalleryImage: GalleryImage = {
            id: Date.now(),
            name: newImage.name,
            url: newImage.preview!,
            folderId: newImage.folderId,
        };
        setImages(prev => [newGalleryImage, ...prev]);
        handleCloseUploadModal();
        toast.show('🚀 Image uploaded successfully!');
    };
    
    const openUploadModal = () => {
        setNewImage(prev => ({ ...prev, folderId: currentFolder?.id || null }));
        setUploadModalOpen(true);
    };

    return (
        <div className="space-y-4 h-full flex flex-col">
            {!isSelectMode && (
                <div className="flex justify-between items-center flex-shrink-0">
                    <h1 className="text-3xl font-montserrat">Image Gallery</h1>
                    <div className="space-x-2">
                        <Button variant="secondary" onClick={() => setCreateFolderModalOpen(true)} disabled={!canManage}>Create Folder</Button>
                        <Button onClick={openUploadModal} disabled={!canManage} title={!canManage ? "You don't have permission to upload images" : ""}>
                            Upload Image
                        </Button>
                    </div>
                </div>
            )}
            
            <div className="flex-shrink-0">
                <nav className="flex items-center text-sm font-medium text-gray-500">
                    <span onClick={() => setCurrentFolder(null)} className="cursor-pointer hover:text-brand-orange">Root</span>
                    {breadcrumbs.map(bc => (
                        <React.Fragment key={bc.id}>
                            <span className="mx-2">/</span>
                            <span>{bc.name}</span>
                        </React.Fragment>
                    ))}
                </nav>
            </div>

            <div className="flex-1 overflow-y-auto">
                {filteredFolders.length === 0 && filteredImages.length === 0 ? (
                    <div className="text-center py-16 text-brand-text-secondary-light dark:text-brand-text-secondary">
                        <p>This folder is empty.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {/* Render Folders */}
                        {!currentFolder && filteredFolders.map(folder => (
                            <div key={folder.id} onClick={() => handleItemClick(folder, 'folder')} className="group flex flex-col items-center justify-center aspect-square rounded-lg cursor-pointer bg-brand-surface-light dark:bg-brand-surface hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                                <FolderIcon className="w-16 h-16 text-brand-orange/70"/>
                                <p className="font-bold text-sm truncate mt-2">{folder.name}</p>
                            </div>
                        ))}
                        {/* Render Images */}
                        {filteredImages.map(image => (
                            <div key={image.id} className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer" onClick={() => handleItemClick(image, 'image')}>
                                <img src={image.url} alt={image.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                                <div className={`absolute inset-0 bg-gradient-to-t from-black/70 to-transparent ${isSelectMode ? 'group-hover:bg-black/40' : 'opacity-0 group-hover:opacity-100 transition-opacity duration-300'}`}>
                                    <div className="absolute bottom-0 left-0 p-3 text-white">
                                        <p className="font-bold text-sm truncate">{image.name}</p>
                                    </div>
                                    {canManage && !isSelectMode && (
                                         <button
                                            onClick={(e) => { e.stopPropagation(); handleDelete(image.id); }}
                                            className="absolute top-2 right-2 p-1.5 bg-brand-red/80 rounded-full text-white hover:bg-brand-red transition-all scale-0 group-hover:scale-100"
                                            aria-label="Delete image"
                                        >
                                            <TrashIcon className="w-4 h-4" />
                                        </button>
                                    )}
                                    {isSelectMode && (
                                        <div className="absolute inset-0 flex items-center justify-center text-white text-lg font-bold opacity-0 group-hover:opacity-100">
                                            Select
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                     </div>
                )}
            </div>
            
            <Modal isOpen={isCreateFolderModalOpen} onClose={() => setCreateFolderModalOpen(false)} title="Create New Folder" footer={
                <div className="space-x-2"><Button variant="secondary" onClick={() => setCreateFolderModalOpen(false)}>Cancel</Button><Button onClick={handleCreateFolder}>Create</Button></div>
            }>
                <input type="text" value={newFolderName} onChange={e => setNewFolderName(e.target.value)} placeholder="Folder Name" className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
            </Modal>
            
            <Modal isOpen={isUploadModalOpen} onClose={handleCloseUploadModal} title="Upload New Image" footer={
                <div className="space-x-2"><Button variant="secondary" onClick={handleCloseUploadModal}>Cancel</Button><Button onClick={handleUpload} disabled={!newImage.file}>Upload</Button></div>
            }>
                <div className="space-y-4">
                    <div className="flex justify-center items-center w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-brand-surface" onDragOver={e => e.preventDefault()} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}>
                        {newImage.preview ? <img src={newImage.preview} alt="Preview" className="h-full w-full object-contain" /> : <div className="text-brand-text-secondary-light dark:text-brand-text-secondary"><UploadIcon className="mx-auto h-12 w-12"/><p className="mt-2 text-sm">Drag & drop or click to select</p></div>}
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileSelect} />
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Image Name</label>
                        <input type="text" value={newImage.name} onChange={(e) => setNewImage(p => ({...p, name: e.target.value}))} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Folder</label>
                        <select value={newImage.folderId || ''} onChange={(e) => setNewImage(p => ({ ...p, folderId: e.target.value ? parseInt(e.target.value) : null }))} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1">
                            <option value="">Root</option>
                            {folders.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                        </select>
                    </div>
                </div>
            </Modal>

            {isLightboxOpen && selectedImage && (
                 <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setLightboxOpen(false)}>
                    <div className="relative max-w-4xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
                        <img src={selectedImage.url} alt={selectedImage.name} className="w-auto h-auto max-w-full max-h-[90vh] object-contain rounded-lg" />
                        <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white font-bold">{selectedImage.name}</p>
                        <button onClick={() => setLightboxOpen(false)} className="absolute -top-2 -right-2 p-2 bg-white/20 rounded-full text-white hover:bg-white/40">
                            <XIcon className="w-6 h-6" />
                        </button>
                    </div>
                 </div>
            )}
        </div>
    );
};

export default ImageGalleryView;