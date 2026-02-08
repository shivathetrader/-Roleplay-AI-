'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import { Sparkles, MessageCircle, CreditCard, Shield, Zap, Users } from 'lucide-react';

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-primary-600" />
              <span className="text-2xl font-bold gradient-text">Roleplay AI</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-700 hover:text-primary-600 font-medium transition">
                Login
              </Link>
              <Link href="/signup" className="gradient-bg text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Create Your Perfect
            <span className="gradient-text"> AI Character</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Design custom AI characters with unique personalities and engage in immersive roleplay conversations. 
            Your imagination is the only limit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="gradient-bg text-white px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition card-shadow">
              Start Creating Free
            </Link>
            <Link href="#features" className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition card-shadow border-2 border-primary-200">
              Learn More
            </Link>
          </div>
        </div>

        {/* Hero Image/Illustration */}
        <div className="mt-16 relative">
          <div className="gradient-bg rounded-2xl p-8 card-shadow-lg">
            <div className="bg-white rounded-lg p-6 space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                  AI
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-gray-800">Hello! I'm your custom AI character. Let's start our adventure!</p>
                  </div>
                </div>
              </div>
              <div className="flex items-start space-x-4 justify-end">
                <div className="flex-1 flex justify-end">
                  <div className="bg-primary-100 rounded-lg p-4 max-w-xs">
                    <p className="text-gray-800">This is amazing! Tell me more about yourself.</p>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-bold">
                  U
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Roleplay AI?</h2>
            <p className="text-xl text-gray-600">Powerful features for immersive character interactions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-xl card-shadow hover:card-shadow-lg transition">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Custom Characters</h3>
              <p className="text-gray-600">Create AI characters with unique personalities, backstories, and speaking styles tailored to your imagination.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-secondary-50 to-white p-6 rounded-xl card-shadow hover:card-shadow-lg transition">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Immersive Chat</h3>
              <p className="text-gray-600">Engage in realistic, context-aware conversations with AI that stays in character at all times.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-xl card-shadow hover:card-shadow-lg transition">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <CreditCard className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Flexible Credits</h3>
              <p className="text-gray-600">Pay as you go with our credit system. Buy any amount and use credits for messages.</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gradient-to-br from-secondary-50 to-white p-6 rounded-xl card-shadow hover:card-shadow-lg transition">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Safe & Secure</h3>
              <p className="text-gray-600">Your privacy matters. Secure authentication and encrypted conversations guaranteed.</p>
            </div>

            {/* Feature 5 */}
            <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-xl card-shadow hover:card-shadow-lg transition">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Powered by cutting-edge AI technology for instant, high-quality responses.</p>
            </div>

            {/* Feature 6 */}
            <div className="bg-gradient-to-br from-secondary-50 to-white p-6 rounded-xl card-shadow hover:card-shadow-lg transition">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Multiple Characters</h3>
              <p className="text-gray-600">Create unlimited characters and switch between them anytime you want.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 mb-12">Pay only for what you use. No subscriptions, no hidden fees.</p>
          
          <div className="max-w-md mx-auto bg-white rounded-2xl card-shadow-lg p-8">
            <div className="mb-6">
              <div className="text-5xl font-bold gradient-text mb-2">₹1 = 15 Credits</div>
              <p className="text-gray-600">1 credit per message</p>
            </div>
            <div className="space-y-3 mb-8 text-left">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">No monthly subscriptions</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">Credits never expire</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">Buy any amount</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-gray-700">Secure payment via Razorpay</span>
              </div>
            </div>
            <Link href="/signup" className="block gradient-bg text-white px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition">
              Get Started Now
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="h-6 w-6 text-primary-400" />
                <span className="text-xl font-bold text-white">Roleplay AI</span>
              </div>
              <p className="text-sm">Create and chat with custom AI characters for immersive roleplay experiences.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/signup" className="hover:text-primary-400 transition">Get Started</Link></li>
                <li><Link href="#features" className="hover:text-primary-400 transition">Features</Link></li>
                <li><Link href="/buy-credits" className="hover:text-primary-400 transition">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/terms" className="hover:text-primary-400 transition">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-primary-400 transition">Privacy Policy</Link></li>
                <li><Link href="/refund" className="hover:text-primary-400 transition">Refund Policy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Important</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">⚠️</span>
                  <span>18+ only</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">⚠️</span>
                  <span>For entertainment only</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">⚠️</span>
                  <span>Credits are non-refundable</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-sm text-center">
            <p>&copy; {new Date().getFullYear()} Roleplay AI. All rights reserved.</p>
            <p className="mt-2 text-gray-500">Credits have no cash value and are for entertainment purposes only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
