'use client';

import { Package, Shield, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card/Card';

const useCases = [
  {
    icon: Package,
    title: 'Asset Tracking',
    description: 'Generate unique QR codes for each asset and track their journey through your supply chain in real-time.',
    example: 'Manufacturing equipment moving from factory to warehouse to customer.',
  },
  {
    icon: Shield,
    title: 'Anti-Counterfeiting',
    description: 'Cryptographically signed codes that cannot be replicated, protecting your brand and products.',
    example: 'Pharmaceutical products with tamper-evident QR codes.',
  },
  {
    icon: MapPin,
    title: 'Geo-Location Intelligence',
    description: 'See exactly where and when assets were scanned, with device information and trust scores.',
    example: 'High-value items tracked through multiple distribution centers.',
  },
];

export function UseCases() {
  return (
    <section className="py-20 bg-bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">Use Cases</h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Discover how Ki8.io powers trust and traceability across industries
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <Card key={index} variant="elevated" className="hover:border-primary transition-colors">
                <CardContent>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Icon className="text-primary" size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-heading font-bold mb-2">{useCase.title}</h3>
                      <p className="text-text-muted mb-3">{useCase.description}</p>
                      <div className="bg-bg-dark border border-border rounded-lg p-3">
                        <p className="text-sm text-text-muted">
                          <span className="text-primary font-medium">Example:</span> {useCase.example}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
