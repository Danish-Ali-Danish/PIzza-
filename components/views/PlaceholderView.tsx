
import React from 'react';
import Card from '../ui/Card';
import { PizzaIcon } from '../icons/IconCollection';

interface PlaceholderViewProps {
  title: string;
}

const PlaceholderView: React.FC<PlaceholderViewProps> = ({ title }) => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-montserrat">{title}</h1>
      <Card className="flex flex-col items-center justify-center text-center h-96">
        <div className="p-4 bg-brand-orange/10 rounded-full mb-4">
            <PizzaIcon className="w-12 h-12 text-brand-orange" />
        </div>
        <h2 className="text-2xl font-montserrat">Coming Soon!</h2>
        <p className="text-brand-text-secondary mt-2 max-w-md">
          This section is currently under development. Check back later for full functionality to manage {title.replace(' Management', '').toLowerCase()}.
        </p>
      </Card>
    </div>
  );
};

export default PlaceholderView;
