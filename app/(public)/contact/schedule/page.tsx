"use client";
import React from 'react';
import { InlineWidget } from 'react-calendly';

export default function ScheduleTourPage() {
    const calendlyUrl = "https://calendly.com/YOUR_CALENDLY_USERNAME/30min-consultation";

    return (
        <div className="container mx-auto py-12">
            <div className="text-center mb-8">
                <h1>Schedule Your Personalized Tour or Consultation</h1>
            </div>
            <div style={{ height: '800px' }}>
                <InlineWidget url={calendlyUrl} styles={{ height: '100%', width: '100%' }} />
            </div>
        </div>
    );
}