"use client";
import React, { useState } from 'react';
import Map, { Marker, Popup, NavigationControl } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Listing } from '@/lib/data';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export default function ListingMap({ listings }: { listings: Listing[] }) {
    const [viewport, setViewport] = useState({
        latitude: 34.0522, // Default Center (LA Area)
        longitude: -118.2437,
        zoom: 9,
    });
    const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

    if (!MAPBOX_TOKEN) {
        return <div className="p-4 bg-red-100 text-red-800 text-center">Map Error: Missing Mapbox Token.</div>;
    }

    return (
        <Map
            {...viewport}
            mapboxAccessToken={MAPBOX_TOKEN}
            style={{ width: '100%', height: '100%', borderRadius: '8px' }}
            mapStyle="mapbox://styles/mapbox/streets-v11"
            onMove={evt => setViewport(evt.viewState)}
        >
            <NavigationControl position="bottom-right" />

            {listings.map((listing) => (
                <Marker
                    key={listing.id}
                    latitude={listing.latitude}
                    longitude={listing.longitude}
                    onClick={(e) => {
                        e.originalEvent.stopPropagation();
                        setSelectedListing(listing);
                    }}
                >
                    <div className={'map-marker map-marker-\${listing.category}'} title={listing.title}>
                        <i className="fas fa-home text-white"></i>
                    </div>
                </Marker>
            ))}

            {selectedListing && (
                <Popup
                    latitude={selectedListing.latitude}
                    longitude={selectedListing.longitude}
                    onClose={() => setSelectedListing(null)}
                    closeOnClick={false}
                    offset={15}
                >
                    <div className="popup-content">
                        <h4 className="font-bold">{selectedListing.title}</h4>
                        <p className="text-sm text-gray-600">{selectedListing.location}</p>
                        <p className="text-lg font-semibold text-red-600 mt-1">{selectedListing.price}</p>
                        <a href={'/properties/\${selectedListing.id}'} className="text-blue-500 hover:underline text-sm mt-2 block">
                            View Details
                        </a>
                    </div>
                </Popup>
            )}
        </Map>
    );
}