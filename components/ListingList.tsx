import Link from 'next/link';
import { Listing } from '@/lib/data';

export default function ListingList({ listings }: { listings: Listing[] }) {
    return (
        <div className="space-y-4 pr-2">
            {listings.length === 0 ? (
                <p className="p-4 bg-gray-50 rounded-md">No listings found. Please check your Supabase connection.</p>
            ) : (
                listings.map((listing) => (
                    <div key={listing.id} className="p-4 border rounded-lg shadow-sm hover:shadow-md transition duration-150 cursor-pointer listing-card">
                        <h3 className="text-lg font-bold">{listing.title}</h3>
                        <p className="text-red-600 font-semibold mt-1">{listing.price}</p>
                        <p className="text-sm text-gray-500"><i className="fas fa-map-marker-alt mr-1"></i> {listing.location}</p>
                        <div className="flex space-x-3 text-xs mt-2">
                            <span><i className="fas fa-bed"></i> {listing.beds} Beds</span>
                            <span><i className="fas fa-bath"></i> {listing.baths} Baths</span>
                            <span><i className="fas fa-ruler-combined"></i> {listing.sq_ft}</span>
                        </div>
                        <Link href={'/properties/\${listing.id}'} className="text-blue-500 text-sm mt-3 inline-block">
                            View Details
                        </Link>
                    </div>
                ))
            )}
        </div>
    );
}