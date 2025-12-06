import { Metadata } from 'next';
import { Icon } from '@/components/ui/icon';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import * as LucideIcons from 'lucide-react';

type IconName = keyof typeof LucideIcons;

interface Feature {
  title: string;
  description: string;
  icon: IconName;
  href: string;
  tips: string[];
}

interface FeatureCategory {
  title: string;
  description: string;
  icon: IconName;
  features: Feature[];
}

export const metadata: Metadata = {
  title: 'Features - AccessForAll',
  description: 'Explore our accessibility features designed for everyone',
};

const featureCategories: FeatureCategory[] = [
  {
    title: 'Visual Assistance',
    description: 'Features to assist users with visual impairments',
    icon: 'Contrast' as IconName,
    features: [
      {
        title: 'Screen Reader',
        description: 'Full compatibility with screen readers including JAWS, NVDA, and VoiceOver',
        icon: 'ScreenShare',
        href: '/features/screen-reader',
        tips: [
          'Use proper heading structure for better navigation',
          'Add alt text to all images',
          'Ensure all interactive elements are keyboard accessible'
        ]
      },
      {
        title: 'High Contrast Mode',
        description: 'Enhanced visibility with adjustable color contrast',
        icon: 'Contrast',
        href: '/features/contrast',
        tips: [
          'Maintain a contrast ratio of at least 4.5:1 for normal text',
          'Use color combinations that are colorblind friendly',
          'Allow users to switch between light and dark modes'
        ]
      },
      {
        title: 'Text Resizing',
        description: 'Adjust text size without breaking layout',
        icon: 'Type',
        href: '/features/text-resizing',
        tips: [
          'Use relative units (em, rem, %) for font sizes',
          'Ensure text remains readable when zoomed to 200%',
          'Test layout at different text sizes'
        ]
      }
    ]
  },
  {
    title: 'Auditory Assistance',
    description: 'Features for users with hearing impairments',
    icon: 'Volume2' as IconName,
    features: [
      {
        title: 'Captions & Transcripts',
        description: 'Accessible multimedia content with captions and transcripts',
        icon: 'Captions',
        href: '/features/captions',
        tips: [
          'Provide synchronized captions for all video content',
          'Include transcripts for audio content',
          'Ensure captions are customizable in size and color'
        ]
      },
      {
        title: 'Visual Alerts',
        description: 'Visual alternatives to audio notifications',
        icon: 'Bell',
        href: '/features/visual-alerts',
        tips: [
          'Provide visual indicators for all audio alerts',
          'Allow customization of alert styles',
          'Ensure alerts are noticeable but not distracting'
        ]
      }
    ]
  },
  {
    title: 'Motor Assistance',
    description: 'Features for users with motor impairments',
    icon: 'Keyboard' as IconName,
    features: [
      {
        title: 'Keyboard Navigation',
        description: 'Complete control without requiring a mouse',
        icon: 'Keyboard',
        href: '/features/keyboard-navigation',
        tips: [
          'Ensure all interactive elements are keyboard accessible',
          'Provide visible focus indicators',
          'Implement logical tab order'
        ]
      },
      {
        title: 'Voice Control',
        description: 'Navigate and interact using voice commands',
        icon: 'Mic',
        href: '/features/voice-control',
        tips: [
          'Support common voice commands',
          'Provide visual feedback for voice commands',
          'Allow customization of voice command triggers'
        ]
      }
    ]
  },
  {
    title: 'Cognitive Assistance',
    description: 'Features to aid users with cognitive disabilities',
    icon: 'Brain' as IconName,
    features: [
      {
        title: 'Reading Assistance',
        description: 'Tools to help with reading and comprehension',
        icon: 'BookOpen',
        href: '/features/reading-assistance',
        tips: [
          'Provide text-to-speech functionality',
          'Offer simplified content versions',
          'Use clear and simple language'
        ]
      },
      {
        title: 'Focus Mode',
        description: 'Reduce distractions for better concentration',
        icon: 'EyeOff',
        href: '/features/focus-mode',
        tips: [
          'Allow users to hide non-essential content',
          'Provide a distraction-free reading mode',
          'Enable customizable focus areas'
        ]
      }
    ]
  }
];

export default function FeaturesPage() {

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Accessibility Features
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Our platform is built with accessibility at its core. Explore the features that make our
          platform usable by everyone, regardless of ability.
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        {featureCategories.map((category) => (
          <section key={category.title} className="space-y-6">
            <div className="mx-auto flex max-w-4xl items-start space-x-3">
              <div className="mt-1 flex-shrink-0 rounded-lg bg-primary/10 p-2">
                <Icon name={category.icon} className="h-5 w-5" />
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-semibold">{category.title}</h2>
                <p className="mt-1 text-muted-foreground">{category.description}</p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {category.features.map((feature) => (
                <Card key={feature.href} className="group relative mx-auto flex h-full w-full max-w-md flex-col overflow-hidden transition-shadow hover:shadow-lg">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-center space-x-3 sm:justify-start">
                      <div className="flex-shrink-0 rounded-lg bg-primary/10 p-1.5 text-primary">
                        <Icon name={feature.icon} className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-center text-lg font-medium sm:text-left">
                        <Link href={feature.href} className="after:absolute after:inset-0 hover:underline">
                          {feature.title}
                        </Link>
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardContent className="flex-1 px-6 pb-6 pt-0">
                      <p className="text-center text-muted-foreground sm:text-left">{feature.description}</p>
                      
                      <div className="mt-5 space-y-2">
                        <h4 className="text-center text-sm font-medium text-foreground sm:text-left">Quick Tips:</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {feature.tips.map((tip, index) => (
                            <li key={index} className="flex items-start sm:items-center">
                              <Icon name="Check" className="mx-auto mt-0.5 h-4 w-4 flex-shrink-0 text-primary sm:mx-0 sm:mr-2" />
                              <span className="text-center sm:text-left">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="mt-6 flex justify-center sm:justify-start">
                        <Button asChild variant="link" className="h-auto p-0 text-sm font-medium text-primary hover:no-underline">
                          <Link href={feature.href} className="inline-flex items-center">
                            Learn more about {feature.title.toLowerCase()}
                            <Icon name="ArrowRight" className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-16 rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 p-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold">Need help getting started?</h2>
          <p className="mt-2 text-muted-foreground">
            Our comprehensive documentation will help you make the most of our accessibility features.
          </p>
          <div className="mt-6">
            <Button asChild size="lg">
              <Link href="/docs">
                View Documentation
                <Icon name="ArrowRight" className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
