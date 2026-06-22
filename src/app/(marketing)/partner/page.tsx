import Link from 'next/link';
import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { Card, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { QrCode, BarChart3, Map, Shield, ArrowRight } from 'lucide-react';

export default function PartnerLandingPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="py-20 bg-bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-heading font-bold mb-6">
                Partner Dashboard
              </h1>
              <p className="text-xl text-text-muted mb-8">
                Generate QR codes, track assets, and monitor API performance with comprehensive analytics.
              </p>
              <Link href="/dashboard/partner">
                <Button size="lg" className="group">
                  Access Dashboard
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent>
                  <QrCode className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">QR Generation</h3>
                  <p className="text-text-muted text-sm">
                    Generate secure QR codes for your assets instantly.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <BarChart3 className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Analytics</h3>
                  <p className="text-text-muted text-sm">
                    Track scans, trust scores, and API performance metrics.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Map className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Asset Tracking</h3>
                  <p className="text-text-muted text-sm">
                    Visualize asset journeys on interactive maps.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Shield className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Trust Score</h3>
                  <p className="text-text-muted text-sm">
                    Monitor API reliability and trust metrics.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
