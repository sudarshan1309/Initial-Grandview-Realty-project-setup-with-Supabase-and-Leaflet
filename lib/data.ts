import { createClient } from './supabase/client';

// Defines the data structure matching your Supabase table
export interface Listing {
    id: string;
    title: string;
    description: string;
    price: string;
    location: string;
    category: string;
    beds: number;
    baths: number;
    sq_ft: string;
    external_url: string;
    latitude: number;
    longitude: number;
    image_url: string;
    is_featured: boolean;
}

export async function fetchListings(): Promise<Listing[]> {
    const supabase = createClient();

    const { data, error } = await supabase
        .from('listings')
        .select('*');

    if (error) {
        console.error("Error fetching listings:", error);
        return [];
    }

    return data as Listing[];
}