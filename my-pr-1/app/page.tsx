import Card from "./components/Card";
import Slider from "./components/Slider";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  const cardViewData = [
    {
      emoji: "🌱",
      title: "Smart Crop Monitoring",
      description: "AI-powered crop health analysis with real-time disease detection and growth tracking for optimal yields.",
    },
    {
      emoji: "�",
      title: "Intelligent Irrigation",
      description: "Automated watering schedules based on weather forecasts and soil moisture levels to conserve water.",
    },
    {
      emoji: "📊",
      title: "Farm Analytics",
      description: "Comprehensive insights on crop performance, soil health, and profitability with detailed reports.",
    },
    {
      emoji: "�",
      title: "Equipment Management",
      description: "Track farm machinery maintenance schedules and optimize equipment usage across your entire farm.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Slider />
      
      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Farm Management Solutions
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools designed to increase productivity and promote sustainable farming practices.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cardViewData.map((cardData, index) => (
              <Card 
                key={index} 
                title={cardData.title} 
                description={cardData.description} 
                emoji={cardData.emoji} 
              />
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 p-6 bg-blue-600 rounded-lg shadow-md text-white">
              <div className="text-left">
                <h3 className="text-lg font-semibold mb-1">Ready to Get Started?</h3>
                <p className="text-blue-100">Join thousands of farmers increasing their yields</p>
              </div>
              <button className="px-6 py-2 bg-white text-blue-600 rounded-md font-medium hover:bg-gray-100 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
}