import { fetchListings } from '@/lib/data';
import ListingMap from '@/components/ListingMap';
import ListingList from '@/components/ListingList';

export default async function PropertiesPage() {
    const listings = await fetchListings();

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 h-[600px] border rounded-lg shadow-xl">
                    <ListingMap listings={listings} />
                </div>
                <div className="lg:col-span-1 max-h-[600px] overflow-y-auto">
                    <ListingList listings={listings} />
                </div>
            </div>
        </div>
    );
}