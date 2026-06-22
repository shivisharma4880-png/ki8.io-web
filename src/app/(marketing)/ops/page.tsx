import Link from 'next/link';
import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { Card, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { Activity, AlertTriangle, Settings, TrendingUp, ArrowRight } from 'lucide-react';

export default function OpsLandingPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="py-20 bg-bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-heading font-bold mb-6">
                Operations Dashboard
              </h1>
              <p className="text-xl text-text-muted mb-8">
                Monitor system health, API performance, and operational metrics in real-time.
              </p>
              <Link href="/dashboard/ops">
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
                  <Activity className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">System Health</h3>
                  <p className="text-text-muted text-sm">
                    Real-time monitoring of API endpoints and services.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <AlertTriangle className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Alerting</h3>
                  <p className="text-text-muted text-sm">
                    Get notified of issues and anomalies immediately.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <TrendingUp className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Performance</h3>
                  <p className="text-text-muted text-sm">
                    Track API response times and throughput metrics.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Settings className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Configuration</h3>
                  <p className="text-text-muted text-sm">
                    Manage system settings and operational parameters.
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
