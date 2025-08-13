import React, { useState } from 'react';
import { Heart, ArrowRight, Mail, Shield, CheckCircle, Star, MessageCircle } from 'lucide-react';

interface FormData {
  gender: string;
  age: string;
  intent: string[];
  email: string;
}

interface Lead {
  id: string;
  gender: string;
  age: string;
  intent: string[];
  email: string;
  timestamp: string;
}

interface PersonalLandingPageProps {
  onLeadSubmit: (lead: Omit<Lead, 'id' | 'timestamp'>) => void;
}

export default function PersonalLandingPage({ onLeadSubmit }: PersonalLandingPageProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    gender: '',
    age: '',
    intent: [],
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleGenderSelect = (gender: string) => {
    setFormData(prev => ({ ...prev, gender }));
    setTimeout(() => setCurrentStep(1), 300);
  };

  const handleAgeChange = (age: string) => {
    setFormData(prev => ({ ...prev, age }));
  };

  const handleIntentToggle = (intent: string) => {
    setFormData(prev => ({
      ...prev,
      intent: prev.intent.includes(intent)
        ? prev.intent.filter(i => i !== intent)
        : [...prev.intent, intent]
    }));
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailSubmit = () => {
    if (!formData.email.trim()) {
      setEmailError('Please enter your email address');
      return;
    }
    
    if (!validateEmail(formData.email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setEmailError('');
    onLeadSubmit({
      gender: formData.gender,
      age: formData.age,
      intent: formData.intent,
      email: formData.email
    });
    setIsSubmitted(true);
  };

  const handleDirectEmail = () => {
    window.location.href = 'mailto:sarah.connect@example.com?subject=Hi Sarah! I saw your message&body=Hi Sarah,%0D%0A%0D%0AI came across your message and would love to connect. Looking forward to hearing from you!%0D%0A%0D%0ABest regards';
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Thank You! I've got your message.
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                I'll be looking over your answers personally. If it feels like we could be great friends 
                (or maybe more!), I'll send you an email very soon. I'm really looking forward to the 
                possibility of connecting with you!
              </p>
              <p className="text-gray-600 mb-8">
                In the meantime, feel free to reach out.
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleDirectEmail}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center group"
              >
                <Mail className="w-5 h-5 mr-3" />
                Send a Direct Email
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <button
                onClick={() => window.open('/contact', '_blank')}
                className="w-full bg-gray-100 text-gray-700 py-4 px-8 rounded-xl font-semibold text-lg hover:bg-gray-200 transition-all duration-200 flex items-center justify-center"
              >
                <MessageCircle className="w-5 h-5 mr-3" />
                Contact Us / Help
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <Shield className="w-4 h-4" />
                <span>Your privacy is protected. We never share your information.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-gray-900">Sarah's Connection</span>
            </div>
            <div className="flex space-x-2">
              {[0, 1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    step <= currentStep ? 'bg-pink-500' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
        <div className="max-w-2xl w-full">
          {currentStep === 0 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
              <div className="mb-8">
                <img
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Sarah"
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover shadow-lg"
                />
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Looking for a real connection?
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  Let's get to know each other a little. Answer a few fun questions to see if we're a match!
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  First things first, are you a...?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { value: 'man', label: '👨 Man', color: 'from-blue-500 to-blue-600' },
                    { value: 'woman', label: '👩 Woman', color: 'from-pink-500 to-pink-600' },
                    { value: 'other', label: '👤 Other', color: 'from-purple-500 to-purple-600' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleGenderSelect(option.value)}
                      className={`bg-gradient-to-r ${option.color} text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <Shield className="w-4 h-4" />
                <span>100% Private & Secure</span>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Great! What's your age?
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  A good friend should know, right? 😉
                </p>
              </div>

              <div className="mb-8">
                <div className="max-w-md mx-auto">
                  <input
                    type="number"
                    min="18"
                    max="80"
                    value={formData.age}
                    onChange={(e) => handleAgeChange(e.target.value)}
                    placeholder="Enter your age"
                    className="w-full text-center text-2xl font-semibold py-4 px-6 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all duration-200"
                  />
                </div>
              </div>

              <button
                onClick={() => formData.age && setCurrentStep(2)}
                disabled={!formData.age}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto group"
              >
                Next
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  What are you hoping to find?
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  (Be honest!)
                </p>
              </div>

              <div className="mb-8 space-y-4">
                {[
                  { value: 'friend', label: '💬 A Good Friend', color: 'border-blue-300 bg-blue-50' },
                  { value: 'partner', label: '💖 A Partner', color: 'border-pink-300 bg-pink-50' },
                  { value: 'exploring', label: '🤔 Just Seeing What Happens', color: 'border-purple-300 bg-purple-50' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleIntentToggle(option.value)}
                    className={`w-full py-4 px-6 rounded-xl font-semibold text-lg border-2 transition-all duration-200 ${
                      formData.intent.includes(option.value)
                        ? `${option.color} border-opacity-100 shadow-md`
                        : 'border-gray-200 bg-white hover:bg-gray-50'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => formData.intent.length > 0 && setCurrentStep(3)}
                disabled={formData.intent.length === 0}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto group"
              >
                Next
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          )}

          {currentStep === 3 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  This is exciting!
                </h2>
                <p className="text-lg text-gray-600 mb-2">
                  How can I get in touch with you if we seem like a good match?
                </p>
                <p className="text-sm text-gray-500 mb-8">
                  Don't worry, I value privacy. Your email is safe with me.
                </p>
              </div>

              <div className="mb-8">
                <div className="max-w-md mx-auto">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, email: e.target.value }));
                      setEmailError('');
                    }}
                    placeholder="Enter your email address..."
                    className={`w-full text-center text-lg py-4 px-6 border-2 rounded-xl focus:ring-2 transition-all duration-200 ${
                      emailError 
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                        : 'border-gray-200 focus:border-pink-500 focus:ring-pink-200'
                    }`}
                  />
                  {emailError && (
                    <p className="text-red-500 text-sm mt-2">{emailError}</p>
                  )}
                </div>
              </div>

              <button
                onClick={handleEmailSubmit}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center mx-auto group"
              >
                Submit & See What's Next!
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-500">
                <Shield className="w-4 h-4" />
                <span>SSL Encrypted • Privacy Protected</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-white/50 backdrop-blur-sm py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">100% Private</p>
                <p className="text-sm text-gray-600">Your data is secure</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Genuine Connections</p>
                <p className="text-sm text-gray-600">Real people, real stories</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Personal Touch</p>
                <p className="text-sm text-gray-600">I read every message</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}