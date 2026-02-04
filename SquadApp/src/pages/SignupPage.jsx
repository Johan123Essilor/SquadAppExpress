import React, { useState } from 'react';

const PlanSelection = () => {
  const [selectedPlan, setSelectedPlan] = useState('free');
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = () => {
    setIsUpgrading(true);
    // Simular proceso de upgrade
    setTimeout(() => {
      alert(`¡Mejora al plan ${selectedPlan === 'free' ? 'Premium' : selectedPlan} completada!`);
      setIsUpgrading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-10 md:mb-16">
          <div className="flex flex-col items-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center">
              <div className="w-8 h-8 bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">B</span>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Choose Your Plan
            </h1>
            <p className="text-lg text-[#9E9FA4] max-w-3xl mx-auto">
              Get the most out of Blitz with premium features
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 my-6 md:my-10"></div>

        {/* Tarjetas de Planes */}
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 md:gap-8 mb-12">
          {/* Plan Free */}
          <div 
            className={`bg-white rounded-xl shadow-md p-6 md:p-8 w-full md:w-1/2 lg:w-1/3 transition-all duration-300 border-2 ${selectedPlan === 'free' ? 'border-[#F5957D] shadow-lg' : 'border-gray-100 hover:border-gray-200'}`}
            onClick={() => setSelectedPlan('free')}
          >
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">Free</h2>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                  BASIC
                </span>
              </div>
              
              <div className="mb-6">
                <span className="text-3xl md:text-4xl font-bold text-gray-900">$0</span>
                <span className="text-[#9E9FA4] ml-1">/month</span>
              </div>
              
              <p className="text-[#9E9FA4] mb-8">Perfect for getting started</p>
              
              <ul className="space-y-3 md:space-y-4 mb-8 flex-grow">
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-[#F5957D]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Up to 3 groups</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-[#F5957D]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Rapid Heat Map services</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-[#F5957D]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Easy access to Blitz configuration</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-[#F5957D]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Time coverage</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-[#F5957D]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Priority matching</span>
                </li>
              </ul>
              
              <button 
                className={`mt-auto w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${selectedPlan === 'free' 
                  ? 'bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPlan('free');
                }}
              >
                {selectedPlan === 'free' ? 'Current Plan' : 'Select Free Plan'}
              </button>
            </div>
          </div>

          {/* Plan Premium */}
          <div 
            className={`bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-xl shadow-xl p-6 md:p-8 w-full md:w-1/2 lg:w-1/3 transform transition-all duration-300 border-2 ${selectedPlan === 'premium' ? 'border-[#F7938F] scale-[1.02] shadow-2xl' : 'border-transparent hover:border-gray-700'}`}
            onClick={() => setSelectedPlan('premium')}
          >
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl md:text-2xl font-bold">Premium</h2>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] text-gray-900">
                  POPULAR
                </span>
              </div>
              
              <div className="mb-6">
                <span className="text-3xl md:text-4xl font-bold">$9.99</span>
                <span className="text-gray-300 ml-1">/month</span>
              </div>
              
              <p className="text-gray-300 mb-8">For serious social butterflies</p>
              
              <ul className="space-y-3 md:space-y-4 mb-8 flex-grow">
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Unlimited group</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Full Heat Map + time coverage</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Unlimited Blitz sessions</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Priority matching algorithm</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Abundant analytics</span>
                </li>
                <li className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] flex items-center justify-center mr-3 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span>Exclusive badges & themes</span>
                </li>
              </ul>
              
              <button 
                className="mt-auto w-full py-3 px-4 bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] text-white font-medium rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPlan('premium');
                }}
              >
                {selectedPlan === 'premium' ? 'Current Plan' : 'Select Premium Plan'}
              </button>
            </div>
          </div>
        </div>

        {/* Botón de Upgrade */}
        <div className="text-center mb-12 md:mb-16">
          <button 
            className="relative bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] text-white font-medium text-base md:text-lg py-3 md:py-4 px-8 md:px-12 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleUpgrade}
            disabled={isUpgrading}
          >
            {isUpgrading ? (
              <div className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </div>
            ) : (
              'Upgrade Now'
            )}
          </button>
        </div>

        {/* Información adicional */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-[#F8A177]/5 via-[#F5957D]/5 to-[#F7938F]/5 p-6 rounded-xl border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center mr-4">
                <svg className="w-5 h-5 text-[#F5957D]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Money-back guarantee</h3>
            </div>
            <p className="text-[#9E9FA4]">30-day refund policy</p>
          </div>
          
          <div className="bg-gradient-to-r from-[#F8A177]/5 via-[#F5957D]/5 to-[#F7938F]/5 p-6 rounded-xl border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center mr-4">
                <svg className="w-5 h-5 text-[#F5957D]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Secure payment</h3>
            </div>
            <p className="text-[#9E9FA4]">Powered by Shopify</p>
          </div>
          
          <div className="bg-gradient-to-r from-[#F8A177]/5 via-[#F5957D]/5 to-[#F7938F]/5 p-6 rounded-xl border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#F8A177]/20 via-[#F5957D]/20 to-[#F7938F]/20 flex items-center justify-center mr-4">
                <svg className="w-5 h-5 text-[#F5957D]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Cancel anytime</h3>
            </div>
            <p className="text-[#9E9FA4]">No commitment required</p>
          </div>
        </div>

        {/* Nota al pie */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center text-[#9E9FA4] text-sm">
          <p>© {new Date().getFullYear()} Blitz. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default PlanSelection;