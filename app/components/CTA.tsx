import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-20 bg-red-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Start Your Journey?
        </h2>
        <p className="text-xl mb-8 text-red-100">
          Join thousands of members who have already transformed their lives. Get started with a 7-day free trial today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center justify-center gap-2 transition-colors">
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 transition-colors">
            Schedule a Tour
          </button>
        </div>
        <p className="mt-6 text-sm text-red-100">
          No credit card required • Cancel anytime • Money-back guarantee
        </p>
      </div>
    </section>
  );
}
