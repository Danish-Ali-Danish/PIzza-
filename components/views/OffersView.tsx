import React, { useState } from 'react';
import type { Offer } from '../../types';
import { mockOffers } from '../../constants';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { toast } from '../ui/Toast';
import Card from '../ui/Card';
import { useSearch } from '../../contexts/SearchContext';
import { useAuth } from '../../contexts/AuthContext';

const OfferForm: React.FC<{offer?: Offer | null}> = ({ offer }) => (
    <form className="space-y-4">
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Offer Title</label>
            <input type="text" defaultValue={offer?.title} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
        </div>
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Description</label>
            <textarea defaultValue={offer?.description} rows={3} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"></textarea>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Discount (%)</label>
                <input type="number" defaultValue={offer?.discount} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
            </div>
             <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Status</label>
                 <select defaultValue={offer?.status} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                    <option>Active</option>
                    <option>Inactive</option>
                </select>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Start Date</label>
                <input type="date" defaultValue={offer?.startDate} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
            </div>
             <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">End Date</label>
                <input type="date" defaultValue={offer?.endDate} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
            </div>
        </div>
    </form>
);

const OffersView: React.FC = () => {
    const [offers, setOffers] = useState<Offer[]>(mockOffers);
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
    const { searchQuery } = useSearch();
    const { hasPermission } = useAuth();
    const canManage = hasPermission('manageOffers');

    const filteredOffers = offers.filter(offer =>
        offer.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddOffer = () => {
        setEditingOffer(null);
        setModalOpen(true);
    };

    const handleEditOffer = (offer: Offer) => {
        setEditingOffer(offer);
        setModalOpen(true);
    };

    const handleSave = () => {
        setModalOpen(false);
        toast.show(`🔥 Offer ${editingOffer ? 'updated' : 'created'} successfully!`);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-montserrat">Offers & Promotions</h1>
                <Button onClick={handleAddOffer} disabled={!canManage} title={!canManage ? "You don't have permission to create offers" : ""}>Create New Offer</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOffers.length > 0 ? filteredOffers.map(offer => (
                    <Card key={offer.id} className="flex flex-col overflow-hidden !p-0">
                        <img src={offer.imageUrl} alt={offer.title} className="w-full h-40 object-cover" />
                        <div className="p-4 flex-1 flex flex-col">
                            <div className="flex justify-between items-start">
                                <h2 className="text-lg font-bold font-montserrat">{offer.title}</h2>
                                <span className={`px-2 py-1 text-xs rounded-full ${offer.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                    {offer.status}
                                </span>
                            </div>
                            <p className="text-sm text-brand-text-secondary-light dark:text-brand-text-secondary mt-1">{offer.startDate} to {offer.endDate}</p>
                            <p className="text-brand-orange text-2xl font-bold my-2">{offer.discount}% OFF</p>
                            <p className="text-sm text-brand-text-secondary-light dark:text-brand-text-secondary flex-1">{offer.description}</p>
                            <div className="flex space-x-2 mt-4">
                                <Button variant="secondary" className="w-full text-xs" onClick={() => handleEditOffer(offer)} disabled={!canManage}>Edit</Button>
                                <Button variant="danger" className="w-full text-xs" disabled={!canManage}>Delete</Button>
                            </div>
                        </div>
                    </Card>
                )) : (
                    <p className="col-span-full text-center p-8 text-brand-text-secondary-light dark:text-brand-text-secondary">
                        No offers found for "{searchQuery}".
                    </p>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
                title={editingOffer ? 'Edit Offer' : 'Create New Offer'}
                footer={
                    <div className="space-x-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleSave}>Save Changes</Button>
                    </div>
                }
            >
                <OfferForm offer={editingOffer} />
            </Modal>
        </div>
    );
};

export default OffersView;