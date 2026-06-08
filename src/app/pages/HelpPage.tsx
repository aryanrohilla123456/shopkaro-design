import { HelpCircle, MessageSquare, Mail, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const faqs = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'How do I create an account?',
        a: 'Click on the "Register" button in the top right corner. You can sign up using your email address or phone number. You\'ll need to verify your account through OTP.'
      },
      {
        q: 'Is AZIZAR free to use?',
        a: 'Yes! Creating an account and listing products is completely free. We only charge a small commission on successful sales.'
      },
      {
        q: 'How do I list a product?',
        a: 'After logging in, click the "Sell Now" button. Fill in your product details, upload up to 10 images, set your price, and publish your listing.'
      }
    ]
  },
  {
    category: 'Buying & Selling',
    questions: [
      {
        q: 'How do payments work?',
        a: 'AZIZAR supports multiple payment methods including Bank Cards (Visa, Mastercard), and mobile balance (Roshan, Etisalat, MTN, Salaam). All payments are secured through escrow.'
      },
      {
        q: 'What is escrow payment?',
        a: 'Escrow is a secure payment system where your money is held by AZIZAR until you confirm receipt of the product. This protects both buyers and sellers.'
      },
      {
        q: 'Can I negotiate the price?',
        a: 'Yes! Use the in-app messaging system to contact the seller and discuss the price. Many sellers are open to reasonable offers.'
      },
      {
        q: 'How do I contact a seller?',
        a: 'On any product page, click the "Contact Seller" button to send a message through our secure messaging system.'
      }
    ]
  },
  {
    category: 'Safety & Security',
    questions: [
      {
        q: 'How does AZIZAR ensure safety?',
        a: 'We use encrypted transactions, escrow payments, verified seller badges, and a rating & review system to ensure safe transactions.'
      },
      {
        q: 'What if I receive a damaged product?',
        a: 'Contact the seller immediately through our messaging system and report the issue. If unresolved, our support team will help mediate.'
      },
      {
        q: 'How do I report a suspicious listing?',
        a: 'On any product page, click the "Report this listing" button. Our team will review and take appropriate action within 24 hours.'
      }
    ]
  },
  {
    category: 'Account & Profile',
    questions: [
      {
        q: 'How do I edit my profile?',
        a: 'Go to your profile page, click "Edit Profile", and update your information including business details, contact info, and profile picture.'
      },
      {
        q: 'Can I delete my account?',
        a: 'Yes, go to Settings and select "Delete Account". Note that this action cannot be undone and all your listings will be removed.'
      },
      {
        q: 'How do reviews work?',
        a: 'After completing a transaction, both buyers and sellers can leave reviews. Reviews help build trust in the community.'
      }
    ]
  }
];

export function HelpPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="mb-2">Help Center</h1>
        <p className="text-muted-foreground">
          Find answers to common questions and get support
        </p>
      </div>

      <Tabs defaultValue="faq" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="faq">Frequently Asked Questions</TabsTrigger>
          <TabsTrigger value="contact">Contact Support</TabsTrigger>
        </TabsList>

        <TabsContent value="faq" className="space-y-6 mt-6">
          {faqs.map((category, idx) => (
            <Card key={idx}>
              <CardHeader>
                <CardTitle>{category.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, qIdx) => (
                    <AccordionItem key={qIdx} value={`item-${idx}-${qIdx}`}>
                      <AccordionTrigger className="text-left">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}

          <Card className="bg-secondary">
            <CardContent className="p-6 text-center">
              <HelpCircle className="size-12 mx-auto mb-4 text-primary" />
              <h3 className="mb-2">Still need help?</h3>
              <p className="text-muted-foreground mb-4">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <Button onClick={() => onNavigate('messages')}>
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="size-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-4">
                  <MessageSquare className="size-6" />
                </div>
                <CardTitle>Live Chat</CardTitle>
                <CardDescription>
                  Get instant help from our support team
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => onNavigate('messages')} className="w-full">
                  Start Chat
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="size-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-4">
                  <Mail className="size-6" />
                </div>
                <CardTitle>Email Support</CardTitle>
                <CardDescription>
                  We'll respond within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href="mailto:support@azizar.af" className="block">
                  <Button variant="outline" className="w-full">
                    support@azizar.af
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="size-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-4">
                  <Phone className="size-6" />
                </div>
                <CardTitle>Phone Support</CardTitle>
                <CardDescription>
                  Available 9 AM - 6 PM (AFT)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href="tel:+93700000000" className="block">
                  <Button variant="outline" className="w-full">
                    +93 700 000 000
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Office Address</CardTitle>
              <CardDescription>
                Visit us during business hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                AZIZAR Marketplace<br />
                Street 10, Wazir Akbar Khan<br />
                Kabul, Afghanistan<br />
                <br />
                Business Hours:<br />
                Saturday - Thursday: 9:00 AM - 6:00 PM<br />
                Friday: Closed
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
