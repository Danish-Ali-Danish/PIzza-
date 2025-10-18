import React, { useState } from 'react';
import type { Review } from '../../types';
import { mockReviews } from '../../constants';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { toast } from '../ui/Toast';
import { StarIcon } from '../icons/IconCollection';
import { useAuth } from '../../contexts/AuthContext';
import { useSearch } from '../../contexts/SearchContext';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className="w-5 h-5 text-brand-gold" filled={i < rating} />
        ))}
    </div>
);

const ReviewsView: React.FC = () => {
    const [reviews, setReviews] = useState<Review[]>(mockReviews);
    const [isModalOpen, setModalOpen] = useState(false);
    const [selectedReview, setSelectedReview] = useState<Review | null>(null);
    const { hasPermission } = useAuth();
    const canManage = hasPermission('manageReviews');
    const { searchQuery } = useSearch();

    const filteredReviews = reviews.filter(review => 
        review.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.orderId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleRespond = (review: Review) => {
        setSelectedReview(review);
        setModalOpen(true);
    };

    const handleSendResponse = () => {
        setModalOpen(false);
        toast.show('✅ Response sent successfully!');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-montserrat">Customer Feedback & Reviews</h1>
            </div>
      
            <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
                        <tr>
                            <th className="p-4 font-semibold">Customer</th>
                            <th className="p-4 font-semibold">Rating</th>
                            <th className="p-4 font-semibold">Comment</th>
                            <th className="p-4 font-semibold">Date</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredReviews.length > 0 ? filteredReviews.map(review => (
                            <tr key={review.id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-brand-surface/50">
                                <td className="p-4">
                                    <div className="flex items-center">
                                        <img src={review.avatarUrl} alt={review.customerName} className="h-10 w-10 rounded-full mr-3"/>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{review.customerName}</span>
                                            <span className="text-xs text-brand-text-secondary-light dark:text-brand-text-secondary font-mono">Order: {review.orderId}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4"><StarRating rating={review.rating} /></td>
                                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary text-sm max-w-sm">{review.comment}</td>
                                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{review.date}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 text-xs rounded-full ${review.status === 'Responded' ? 'bg-blue-500/20 text-blue-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                        {review.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex space-x-2">
                                        {review.status === 'Pending' && <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => handleRespond(review)} disabled={!canManage} title={!canManage ? "You don't have permission to respond" : ""}>Respond</Button>}
                                        <Button variant="danger" className="px-3 py-1 text-xs" disabled={!canManage} title={!canManage ? "You don't have permission to delete reviews" : ""}>Delete</Button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={6} className="text-center p-8 text-brand-text-secondary-light dark:text-brand-text-secondary">
                                    No reviews found for "{searchQuery}".
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setModalOpen(false)}
                title={`Respond to ${selectedReview?.customerName}`}
                footer={
                    <div className="space-x-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleSendResponse}>Send Response</Button>
                    </div>
                }
            >
                <div>
                    <p className="text-brand-text-secondary-light dark:text-brand-text-secondary p-4 bg-gray-100 dark:bg-brand-surface rounded-md border border-gray-200 dark:border-gray-700">
                        "{selectedReview?.comment}"
                    </p>
                    <textarea 
                        rows={5} 
                        placeholder="Type your response here..."
                        className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-4 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
                    ></textarea>
                </div>
            </Modal>
        </div>
    );
};

export default ReviewsView;