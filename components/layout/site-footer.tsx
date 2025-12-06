import Link from 'next/link';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t bg-background/95">
      <div className="container py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">AccessForAll</h3>
            <p className="text-sm text-muted-foreground">
              Making the web accessible for everyone, one feature at a time.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4 text-sm font-semibold">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/features/screen-reader" className="hover:text-primary">Screen Reader</Link></li>
              <li><Link href="/features/keyboard-navigation" className="hover:text-primary">Keyboard Navigation</Link></li>
              <li><Link href="/features/color-contrast" className="hover:text-primary">Color Contrast</Link></li>
              <li><Link href="/features/text-to-speech" className="hover:text-primary">Text to Speech</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 text-sm font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/blog" className="hover:text-primary">Blog</Link></li>
              <li><Link href="/docs" className="hover:text-primary">Documentation</Link></li>
              <li><Link href="/accessibility" className="hover:text-primary">Accessibility Guide</Link></li>
              <li><Link href="/community" className="hover:text-primary">Community</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 text-sm font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
              <li><Link href="/careers" className="hover:text-primary">Careers</Link></li>
              <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-10 border-t pt-6">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} AccessForAll. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
