import React from 'react';
import { Card, CardContent } from '../components/ui/card';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">About SunFlower</h1>
        
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                SunFlower was founded with a simple mission: to bring joy and beauty into people's lives through the gift of fresh, premium flowers. Since our establishment, we've been dedicated to sourcing the finest blooms and creating stunning arrangements that celebrate life's special moments.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every bouquet we create is a labor of love, carefully arranged by our expert florists who share a passion for floral artistry and customer satisfaction.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-4">Our Promise</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-secondary">✓</span>
                    <span>Only the freshest flowers</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-secondary">✓</span>
                    <span>Expert floral design</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-secondary">✓</span>
                    <span>Timely delivery</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-secondary">✓</span>
                    <span>100% satisfaction guarantee</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    <strong className="text-foreground">Address:</strong><br />
                    123 Flower Street, District 1<br />
                    Ho Chi Minh City, Vietnam
                  </p>
                  <p>
                    <strong className="text-foreground">Phone:</strong><br />
                    +84 (0)28 1234 5678
                  </p>
                  <p>
                    <strong className="text-foreground">Email:</strong><br />
                    hello@sunflower.vn
                  </p>
                  <p>
                    <strong className="text-foreground">Hours:</strong><br />
                    Mon - Sat: 8:00 AM - 8:00 PM<br />
                    Sunday: 9:00 AM - 6:00 PM
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
