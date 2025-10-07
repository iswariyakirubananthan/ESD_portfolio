import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Target, Heart } from 'lucide-react';

const About = () => {
  const expertiseAreas = [
    'Time Management',
    'Creativity', 
    'Problem Solving',
    'Negotiation',
    'Critical Thinking',
    'Leadership'
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate software engineering student with a drive for innovation and excellence
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main About Card */}
          <div className="lg:col-span-2">
            <Card className="card-hover h-full">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <User className="h-6 w-6 text-primary mr-3" />
                  <h3 className="text-2xl font-semibold">My Story</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I am a second-year BSc (Hons) Computer Science and Software Engineering student at SLIIT Northern Uni, 
                  with a passion for technology and problem-solving. I have gained foundational knowledge in programming 
                  languages such as Java and C++, as well as web development technologies.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Eager to apply my skills in a real-world setting, I am actively seeking internship opportunities 
                  where I can contribute to meaningful projects and further develop my expertise in software engineering. 
                  I believe in continuous learning and staying updated with the latest technological advancements.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Expertise Areas */}
          <div className="space-y-6">
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Target className="h-5 w-5 text-primary mr-2" />
                  <h4 className="text-lg font-semibold">Core Expertise</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {expertiseAreas.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Heart className="h-5 w-5 text-primary mr-2" />
                  <h4 className="text-lg font-semibold">What Drives Me</h4>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  I'm passionate about creating solutions that make a difference. Whether it's developing 
                  web applications or solving complex programming challenges, I approach every project 
                  with enthusiasm and dedication.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;