import FeatureCard from './FeatureCard';

function Features() {
  const features = [
    {
      icon: '📝',
      title: 'Report Civic Issues',
      description: 'Easily report problems like potholes, garbage, broken streetlights, and more with just a few clicks.'
    },
    {
      icon: '📊',
      title: 'Track Progress',
      description: 'Monitor the status of your reports in real-time and get updates when action is taken.'
    },
    {
      icon: '🗣️',
      title: 'Make Your Voice Heard',
      description: 'Your reports matter. Citizens together create pressure for positive change in communities.'
    },
    {
      icon: '🤝',
      title: 'Stronger Communities',
      description: 'Build safer, cleaner neighborhoods by engaging with local authorities and fellow citizens.'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Everything you need to make your community better
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
