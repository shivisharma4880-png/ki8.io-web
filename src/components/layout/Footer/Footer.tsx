import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-bg-dark font-heading font-bold">K</span>
              </div>
              <span className="text-lg font-heading font-bold text-text-main">ki8.io</span>
            </div>
            <p className="text-text-muted text-sm">
              The Machine-Code Trust Layer
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-heading font-bold text-text-main mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/partner" className="text-text-muted hover:text-text-main text-sm">
                  Partner
                </Link>
              </li>
              <li>
                <Link href="/ops" className="text-text-muted hover:text-text-main text-sm">
                  Operations
                </Link>
              </li>
              <li>
                <Link href="/customer-support" className="text-text-muted hover:text-text-main text-sm">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-heading font-bold text-text-main mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/docs" className="text-text-muted hover:text-text-main text-sm">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/api" className="text-text-muted hover:text-text-main text-sm">
                  API Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-bold text-text-main mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-text-muted hover:text-text-main text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-text-muted hover:text-text-main text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-text-muted text-sm">
          <p>&copy; {new Date().getFullYear()} Ki8.io. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
