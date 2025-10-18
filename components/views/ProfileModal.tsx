
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../ui/Toast';
import { UploadIcon } from '../icons/IconCollection';

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
    const { currentUser, setCurrentUser } = useAuth();
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [avatar, setAvatar] = useState<{ file: File | null, preview: string | null }>({ file: null, preview: null });
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (currentUser) {
            setFormData({ name: currentUser.name, email: currentUser.email });
            setAvatar({ file: null, preview: currentUser.avatarUrl });
        }
    }, [currentUser, isOpen]);

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleFileChange = useCallback((acceptedFiles: FileList) => {
        const file = acceptedFiles[0];
        if (file) {
            const preview = URL.createObjectURL(file);
            setAvatar({ file, preview });
        }
    }, []);

    const handleDrop = (e: React.DragEvent) => { e.preventDefault(); handleFileChange(e.dataTransfer.files); };
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files) { handleFileChange(e.target.files); }};

    const handleSave = () => {
        if (!currentUser) return;
        
        setCurrentUser({
            ...currentUser,
            name: formData.name,
            email: formData.email,
            avatarUrl: avatar.preview || currentUser.avatarUrl,
        });
        toast.show('👤 Your profile has been updated!');
        onClose();
    };

    if (!currentUser) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Edit My Profile"
            footer={
                <div className="space-x-2">
                    <Button variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSave}>Save Changes</Button>
                </div>
            }
        >
            <div className="space-y-6">
                <div className="flex items-center space-x-6">
                    <div 
                        className="relative w-24 h-24 rounded-full group cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={e => e.preventDefault()} 
                        onDrop={handleDrop}
                    >
                        <img src={avatar.preview || currentUser.avatarUrl} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                        <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <UploadIcon className="w-6 h-6" />
                        </div>
                    </div>
                     <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileSelect} />
                    <div>
                        <h3 className="text-xl font-bold">{currentUser.name}</h3>
                        <p className="text-brand-text-secondary-light dark:text-brand-text-secondary">{currentUser.role}</p>
                    </div>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Full Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default ProfileModal;
