import { Dumbbell, Users, Clock, Trophy, Heart, Zap } from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Premium Equipment',
    description: 'Access to the latest fitness machines and free weights from top brands.',
  },
  {
    icon: Users,
    title: 'Expert Trainers',
    description: 'Certified personal trainers dedicated to helping you reach your goals.',
  },
  {
    icon: Clock,
    title: '24/7 Access',
    description: 'Work out on your schedule with round-the-clock gym access.',
  },
  {
    icon: Trophy,
    title: 'Group Classes',
    description: 'Over 50 weekly classes including yoga, HIIT, spinning, and more.',
  },
  {
    icon: Heart,
    title: 'Wellness Programs',
    description: 'Nutrition counseling and wellness coaching included in membership.',
  },
  {
    icon: Zap,
    title: 'Results Guaranteed',
    description: 'Track your progress and see real results with our proven programs.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to achieve your fitness goals under one roof
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-red-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
