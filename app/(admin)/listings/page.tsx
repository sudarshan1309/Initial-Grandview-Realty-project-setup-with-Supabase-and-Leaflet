import { createServerSideClient } from '@/lib/supabase/server';
import { Listing } from '@/lib/data';
import Link from 'next/link';

export default async function AdminListingsPage() {
    const supabase = await createServerSideClient();
    const { data: listings, error } = await supabase.from('listings').select('*');

    if (error) {
        console.error(error);
        return <div className="text-red-600">Error loading listings.</div>;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Property Management ({listings.length})</h1>
                <Link href="/admin/listings/new" className="bg-red-800 text-white px-4 py-2 rounded hover:bg-red-700">
                    + Add New Listing
                </Link>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <ul className="divide-y divide-gray-200">
                    {(listings as Listing[]).map((listing) => (
                        <li key={listing.id} className="px-6 py-4 flex justify-between items-center">
                            <div>
                                <p className="text-lg font-semibold">{listing.title}</p>
                                <p className="text-sm text-gray-500">{listing.location} | {listing.price}</p>
                            </div>
                            <div className="space-x-4">
                                <Link href={'/admin/listings/\${listing.id}'} className="text-blue-600 hover:text-blue-800">Edit</Link>
                                <button className="text-red-600 hover:text-red-800">Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}