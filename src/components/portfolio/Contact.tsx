import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'iswariyakirubananthan@gmail.com',
      href: 'mailto:iswariyakirubananthan@gmail.com',
      color: 'text-primary'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+94 761840029',
      href: 'tel:+94761840029',
      color: 'text-secondary'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Jaffna, Northern, Sri Lanka',
      href: '#',
      color: 'text-accent'
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/iswariya-kirubananthan-b51964376',
      color: 'text-blue-600'
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/iswariyakirubananthan',
      color: 'text-gray-800 dark:text-gray-200'
    }
  ];

  const references = [
    {
      name: 'Mr V.A.M R. Sinthujan',
      title: 'BSc (Hons) in IT (CyberSecurity)',
      position: 'Lecturer SLIIT NORTHERN UNI, Jaffna, Sri Lanka',
      phone: '+94 768035092',
      email: 'sinthujanr@sliit.lk'
    },
    {
      name: 'Mr K. Thiruthanigesan',
      title: 'BSc, M.Sc CompSci, M. Phil (Para-Reading)',
      position: 'Lecturer SLIIT NORTHERN UNI, Jaffna, Sri Lanka',
      additional: 'Member of Sri Lanka Young Scientists Forum (NASTEC)',
      phone: '+94 779902255',
      email: 'thiruthanigesan.k@sliit.lk'
    }
  ];

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to start a conversation? I'm always open to discussing opportunities and new projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Send className="h-5 w-5 mr-2 text-primary" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  {contactInfo.map((contact, index) => {
                    const IconComponent = contact.icon;
                    return (
                      <div key={index} className="text-center">
                        <div className="mx-auto mb-3 p-3 bg-muted rounded-full w-fit">
                          <IconComponent className={`h-5 w-5 ${contact.color}`} />
                        </div>
                        <h4 className="font-semibold mb-1">{contact.label}</h4>
                        <a 
                          href={contact.href}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                        >
                          {contact.value}
                        </a>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <h4 className="font-semibold mb-4 text-center">Connect with me</h4>
                  <div className="flex justify-center space-x-4">
                    {socialLinks.map((social, index) => {
                      const IconComponent = social.icon;
                      return (
                        <Button key={index} variant="outline" size="sm" asChild>
                          <a 
                            href={social.href} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center"
                          >
                            <IconComponent className={`h-4 w-4 mr-2 ${social.color}`} />
                            {social.label}
                          </a>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div>
            <Card className="card-hover h-full">
              <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                <h3 className="text-xl font-semibold mb-4">Ready to collaborate?</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  I'm actively seeking internship opportunities and exciting projects to work on.
                </p>
                <Button variant="accent" size="lg" className="w-full" asChild>
                  <a href="mailto:iswariyakirubananthan@gmail.com">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* References */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8">
            Professional <span className="gradient-text">References</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {references.map((reference, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-lg mb-1">{reference.name}</h4>
                  <p className="text-primary text-sm mb-1">{reference.title}</p>
                  <p className="text-muted-foreground text-sm mb-2">{reference.position}</p>
                  {reference.additional && (
                    <p className="text-muted-foreground text-xs mb-3 italic">{reference.additional}</p>
                  )}
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center">
                      <Phone className="h-3 w-3 mr-2 text-muted-foreground" />
                      <a href={`tel:${reference.phone}`} className="hover:text-primary transition-colors">
                        {reference.phone}
                      </a>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-3 w-3 mr-2 text-muted-foreground" />
                      <a href={`mailto:${reference.email}`} className="hover:text-primary transition-colors break-all">
                        {reference.email}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;