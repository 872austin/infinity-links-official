import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Mail, MapPin, Clock } from 'lucide-react';

const ContactScreen: React.FC = () => {
  const handleWhatsAppContact = () => {
    const phoneNumber = '254768810610';
    const message = encodeURIComponent('Hello Infinity Links, I would like to get in touch with you.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleEmailContact = () => {
    window.open('mailto:kenaniaustin2@gmail.com', '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-muted-foreground text-lg">
            Get in touch with us for any questions or inquiries about our jewelry collection
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* WhatsApp Contact */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-xl">WhatsApp</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                Chat with us directly on WhatsApp for quick assistance and instant responses
              </p>
              <Button 
                onClick={handleWhatsAppContact}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Contact Us on WhatsApp
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                +254 768 810 610
              </p>
            </CardContent>
          </Card>

          {/* Email Contact */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Email</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                Send us an email for detailed inquiries or business partnerships
              </p>
              <Button 
                onClick={handleEmailContact}
                variant="outline"
                className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
              >
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                kenaniaustin2@gmail.com
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Business Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Business Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <MapPin className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-muted-foreground">Kenya</p>
              </div>
              
              <div className="flex flex-col items-center">
                <Clock className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Response Time</h3>
                <p className="text-muted-foreground">Within 24 hours</p>
              </div>
              
              <div className="flex flex-col items-center">
                <MessageCircle className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Preferred Contact</h3>
                <p className="text-muted-foreground">WhatsApp</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <CardContent className="text-center py-8">
            <h2 className="text-2xl font-bold mb-4">Ready to Start Shopping?</h2>
            <p className="text-lg opacity-90 mb-6">
              Explore our premium collection of watches, bracelets, and necklaces
            </p>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => window.location.href = '/shop'}
              className="bg-white text-primary hover:bg-white/90"
            >
              Browse Our Collection
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ContactScreen;