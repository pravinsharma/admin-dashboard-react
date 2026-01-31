import { TrufflPageLayout } from '../components/layout/TrufflPageLayout';

export const StorePage = () => {
  return (
    <TrufflPageLayout title="Store" description="Purchase new sensors and accessories.">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
             { name: 'Air Quality Monitor Pro', price: '$129', image: 'https://images.unsplash.com/photo-1585771724684-3821fb48bbcd?w=400&q=80' },
             { name: 'CO2 Sensor Mini', price: '$49', image: 'https://images.unsplash.com/photo-1631553120681-42004245b085?w=400&q=80' },
             { name: 'Replacement Filter', price: '$25', image: 'https://images.unsplash.com/photo-1544719576-9c41bc19ecb3?w=400&q=80' }
          ].map((item) => (
             <div key={item.name} className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden group">
                <div className="h-48 bg-black/20 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute top-4 right-4 bg-truffl-green text-truffl-bg text-xs font-bold px-2 py-1 rounded-md">
                        {item.price}
                    </div>
                </div>
                <div className="p-6">
                   <h3 className="text-white font-medium mb-2">{item.name}</h3>
                   <p className="text-xs text-truffl-text-dim mb-4">High precision sensor for accurate readings.</p>
                   <button className="w-full py-2 bg-white/10 hover:bg-truffl-green hover:text-truffl-bg text-white text-sm font-medium rounded-xl transition-colors">
                      Add to Cart
                   </button>
                </div>
             </div>
          ))}
       </div>
    </TrufflPageLayout>
  );
};
