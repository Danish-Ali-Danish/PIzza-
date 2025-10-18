
import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useSearch } from '../contexts/SearchContext';
import { SearchIcon, SunIcon, MoonIcon, LogoutIcon, UserCogIcon } from './icons/IconCollection';

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-brand-surface transition-colors">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
    );
};

const UserProfile: React.FC<{ onProfileClick: () => void }> = ({ onProfileClick }) => {
    const { currentUser } = useAuth();
    const [isOpen, setOpen] = useState(false);

    if (!currentUser) return null;

    return (
        <div className="relative">
            <button onClick={() => setOpen(!isOpen)} className="flex items-center space-x-3">
                <img src={currentUser.avatarUrl} alt="User Avatar" className="h-10 w-10 rounded-full border-2 border-brand-orange" />
                <div className="text-left hidden md:block">
                    <p className="font-semibold text-sm">{currentUser.name}</p>
                    <p className="text-xs text-brand-text-secondary-light dark:text-brand-text-secondary">{currentUser.role}</p>
                </div>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-brand-light-secondary dark:bg-brand-dark-secondary rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-20">
                    <button 
                        onClick={() => { onProfileClick(); setOpen(false); }}
                        className="w-full flex items-center px-4 py-2 text-sm text-brand-text-secondary-light dark:text-brand-text-secondary hover:bg-gray-200 dark:hover:bg-brand-surface"
                    >
                        <UserCogIcon className="w-4 h-4 mr-2" />
                        My Profile
                    </button>
                    <button className="w-full flex items-center px-4 py-2 text-sm text-brand-red hover:bg-gray-200 dark:hover:bg-brand-surface">
                        <LogoutIcon className="w-4 h-4 mr-2"/>
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
};


const Header: React.FC<{ onProfileClick: () => void }> = ({ onProfileClick }) => {
    const { searchQuery, setSearchQuery } = useSearch();

    return (
        <header className="h-20 flex-shrink-0 flex items-center justify-between px-8 border-b border-gray-200 dark:border-gray-800 bg-brand-light-secondary dark:bg-brand-dark-secondary">
            <div className="relative flex-1 max-w-xl">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-text-secondary-light dark:text-brand-text-secondary" />
                <input
                    type="text"
                    placeholder="Search orders, customers, or menu items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-brand-light dark:bg-brand-surface rounded-full py-2 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition"
                />
            </div>
            <div className="flex items-center space-x-4">
                <ThemeToggle />
                <div className="h-8 w-px bg-gray-200 dark:bg-gray-700"></div>
                <UserProfile onProfileClick={onProfileClick} />
            </div>
        </header>
    );
};

export default Header;
