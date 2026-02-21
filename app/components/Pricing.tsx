import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '$29',
    period: '/month',
    features: [
      'Access to gym equipment',
      'Locker room access',
      'Free fitness assessment',
      'Mobile app access',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    price: '$59',
    period: '/month',
    features: [
      'Everything in Basic',
      'Unlimited group classes',
      '2 personal training sessions/month',
      'Nutrition consultation',
      'Guest privileges',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: '$99',
    period: '/month',
    features: [
      'Everything in Premium',
      'Unlimited personal training',
      'Priority class booking',
      'Spa & recovery access',
      'Meal planning service',
      'Exclusive member events',
    ],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Membership Plans</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan to start your fitness journey today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-red-600 ring-4 ring-red-500 scale-105'
                  : 'bg-gray-800'
              } relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-red-600 px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className="text-gray-400 ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-white text-red-600 hover:bg-gray-100'
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
