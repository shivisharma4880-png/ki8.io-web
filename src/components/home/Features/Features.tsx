'use client';

import { QrCode, Map, Shield, Zap, BarChart3, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card/Card';

const features = [
  {
    icon: QrCode,
    title: 'QR Code Generation',
    description: 'Generate secure QR codes with cryptographic signatures for tamper-proof asset identification.',
  },
  {
    icon: Map,
    title: 'Real-Time Tracking',
    description: 'Track assets across the globe with geo-location data and scan history visualization.',
  },
  {
    icon: Shield,
    title: 'Trust & Verification',
    description: 'Cryptographic verification ensures authenticity and prevents counterfeiting.',
  },
  {
    icon: Zap,
    title: 'Fast & Reliable',
    description: 'High-performance APIs designed for industrial scanning pipelines and real-time operations.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Comprehensive analytics with trust scores, scan counts, and API performance metrics.',
  },
  {
    icon: Globe,
    title: 'Global Scale',
    description: 'Track assets across multiple countries and facilities with detailed location intelligence.',
  },
];

export function Features() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">Key Features</h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Everything you need for secure asset tracking and verification
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover:border-primary transition-colors">
                <CardContent>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-lg font-heading font-bold mb-2">{feature.title}</h3>
                  <p className="text-text-muted text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
