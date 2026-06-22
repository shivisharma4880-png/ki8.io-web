import Link from 'next/link';
import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { Card, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { Users, Shield, Database, Settings, ArrowRight } from 'lucide-react';

export default function AdminLandingPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="py-20 bg-bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-heading font-bold mb-6">
                Admin Portal
              </h1>
              <p className="text-xl text-text-muted mb-8">
                Manage users, configure settings, and monitor system-wide operations.
              </p>
              <Link href="/dashboard/admin">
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
                  <Users className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">User Management</h3>
                  <p className="text-text-muted text-sm">
                    Manage user accounts, roles, and permissions.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Shield className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Security</h3>
                  <p className="text-text-muted text-sm">
                    Configure security policies and access controls.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Database className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Data Management</h3>
                  <p className="text-text-muted text-sm">
                    Manage assets, scans, and system data.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Settings className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">System Settings</h3>
                  <p className="text-text-muted text-sm">
                    Configure system-wide settings and preferences.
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
