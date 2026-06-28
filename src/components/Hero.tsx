/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Award, ShieldAlert, Hammer, Feather, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#054483]/10 py-20 sm:py-28 bg-[#f0f4f8]">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-white/50 z-0"></div>
      
      {/* Soft brand glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#0077b6]/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-12 flex flex-col items-center text-center pointer-events-auto mx-auto max-w-4xl w-full">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#054483]/5 border border-[#054483]/20 text-[#054483] font-mono text-[10px] font-bold tracking-widest uppercase mb-6 rounded-full shadow-sm">
              <Award className="w-3.5 h-3.5 text-[#f26422]" />
              <span>RESULT ORIENTED ADVERTISEMENT SOLUTIONS</span>
            </div>

            <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#111827] mb-6 leading-tight">
              "Man Gets Whatever <br className="hidden sm:block" />
              <span className="font-serif italic font-medium text-[#054483]">
                He Strives For"
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4b5563] font-sans max-w-3xl mb-10 leading-relaxed font-medium">
              We have a mission to help every business in Pakistan for its radical growth. No matter it is a small business or a big organization we are capable of understanding their marketing needs which helps us in designing more realistic advertisement solutions based on actual market conditions & selected audience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-14 font-sans justify-center">
              <a href="mailto:futuregrp.pk@gmail.com" className="pointer-events-auto px-8 py-3.5 bg-[#f26422] hover:bg-[#d95316] text-white font-bold rounded-sm uppercase tracking-wider text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                Get a Quote <ArrowRight className="w-4 h-4" />
              </a>
              <a href="tel:+923219479265" className="pointer-events-auto px-8 py-3.5 bg-white border-2 border-[#054483] text-[#054483] hover:bg-[#054483]/5 font-bold rounded-sm uppercase tracking-wider text-sm transition-all flex items-center justify-center">
                Call Us Now
              </a>
            </div>

            {/* Division Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl font-sans mx-auto text-left">
              <div className="p-6 bg-white border border-gray-200 shadow-sm rounded-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-3 text-[#054483]">
                  <Hammer className="w-5 h-5 text-[#f26422]" />
                  <span className="font-serif text-lg font-bold tracking-wide">HM ADVERTISING</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Providing Advertisement & Exhibition Management Services Since 2015. We are focused to deliver strong brand identity.
                </p>
              </div>

              <div className="p-6 bg-white border border-gray-200 shadow-sm rounded-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-3 text-[#054483]">
                  <Feather className="w-5 h-5 text-[#f26422]" />
                  <span className="font-serif text-lg font-bold tracking-wide">ENERGY SIGN</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Providing signboards and billboards manufacturing services since 2015 for reliable results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
