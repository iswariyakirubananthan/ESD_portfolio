import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My academic journey in computer science and software engineering
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="card-hover">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl mb-2">
                B.Sc (Hons) Computer Science and Software Engineering
              </CardTitle>
              <div className="flex flex-wrap items-center justify-center gap-4 text-muted-foreground">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  SLIIT Northern University
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Expected Graduation: October 2026
                </div>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <div className="mb-6">
                <Badge variant="secondary" className="text-sm">
                  Currently in 2nd Year
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <h4 className="font-semibold mb-2 text-primary">Focus Areas</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Software Engineering</li>
                    <li>Computer Science</li>
                    <li>Programming Fundamentals</li>
                  </ul>
                </div>
                
                <div className="text-center">
                  <h4 className="font-semibold mb-2 text-primary">Key Subjects</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Object-Oriented Programming</li>
                    <li>Database Management</li>
                    <li>Web Development</li>
                  </ul>
                </div>
                
                <div className="text-center">
                  <h4 className="font-semibold mb-2 text-primary">Skills Developed</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Problem Solving</li>
                    <li>Project Management</li>
                    <li>Team Collaboration</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Location:</strong> Jaffna, Northern Province, Sri Lanka
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;