import Link from 'next/link';
import { AIChatBox } from './components/AIChatBox';
import ContactForm from './components/ContactForm';
import DashboardLayout from './components/DashboardLayout';

export default function Home() {
  return (
  <DashboardLayout>
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to Maitreya
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Discover the power of AI-driven insights and human connection
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/component-showcase">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
              Explore Components
            </button>
          </Link>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            AI-Powered Chat
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Engage in intelligent conversations with our advanced AI assistant
            </p>
          <AIChatBox messages={[]} onSendMessage={() => {}} />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Have questions or need support? We're here to help.
          </p>
          <ContactForm />
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
  );
}

// TODO: Add more content
// TODO: Add animations
// TODO: Add testimonials
// TODO: Add features section
// TODO: Add call to action
// TODO: Add footer
// TODO: Add navigation
// TODO: Add hero section
// TODO: Add social proof
// TODO: Add pricing
// TODO: Add integrations
// TODO: Add case studies