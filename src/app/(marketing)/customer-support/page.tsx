import Link from 'next/link';
import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { Card, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { MessageCircle, Book, HelpCircle, Mail, ArrowRight } from 'lucide-react';

export default function CustomerSupportLandingPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="py-20 bg-bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-heading font-bold mb-6">
                Customer Support
              </h1>
              <p className="text-xl text-text-muted mb-8">
                Get help, access documentation, and find answers to common questions.
              </p>
              <Link href="/dashboard/customer-support">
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
                  <MessageCircle className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Live Chat</h3>
                  <p className="text-text-muted text-sm">
                    Chat with our support team in real-time.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Book className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Documentation</h3>
                  <p className="text-text-muted text-sm">
                    Comprehensive guides and API documentation.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <HelpCircle className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">FAQ</h3>
                  <p className="text-text-muted text-sm">
                    Find answers to frequently asked questions.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Mail className="text-primary mb-4" size={32} />
                  <h3 className="text-lg font-heading font-bold mb-2">Email Support</h3>
                  <p className="text-text-muted text-sm">
                    Send us an email and we&apos;ll get back to you.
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
