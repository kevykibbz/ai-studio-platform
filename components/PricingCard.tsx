import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingTier {
  name: string;
  icon: React.ReactNode;
  price: {
    monthly: number;
    annual: number;
  };
  description: string;
  features: PricingFeature[];
  cta: string;
  popular?: boolean;
}

interface PricingCardProps {
  tier: PricingTier;
  isAnnual: boolean;
  calculatePrice: (tier: PricingTier) => number;
  calculateSavings: (tier: PricingTier) => number;
}

export function PricingCard({ tier, isAnnual, calculatePrice, calculateSavings }: PricingCardProps) {
  return (
    <div className={cn("relative group", tier.popular && "md:-mt-8")}>
      <Card className={cn(
        "relative h-full bg-linear-to-br from-white/[0.07] to-white/2 backdrop-blur-xl rounded-3xl p-8 border transition-all duration-300",
        tier.popular 
          ? "border-indigo-500/30 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/20" 
          : "border-white/10 hover:border-white/20"
      )}>
        {/* Badge for popular tier - overflows from top edge */}
        {tier.popular && (
          <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-linear-to-r from-purple-500 to-indigo-600 text-white border-0 shadow-lg">
            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Best Value
          </Badge>
        )}

        {/* Icon */}
        <div className={cn(
          "flex items-center justify-center w-12 h-12 rounded-xl mb-6",
          tier.popular ? "bg-indigo-600/20 text-indigo-400" : "bg-white/5 text-slate-400"
        )}>
          {tier.icon}
        </div>

        {/* Tier Name */}
        <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>

        {/* Price */}
        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-extrabold">${calculatePrice(tier)}</span>
            {tier.price.monthly > 0 && (
              <span className="text-slate-400 text-sm">per user/month</span>
            )}
          </div>
          {isAnnual && tier.price.monthly > 0 && (
            <p className="text-xs text-green-400 mt-1">
              Save {calculateSavings(tier)}% with annual billing
            </p>
          )}
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm mb-6">{tier.description}</p>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {tier.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <svg 
                className={cn(
                  "w-5 h-5 shrink-0 mt-0.5",
                  feature.included ? "text-indigo-400" : "text-slate-600"
                )} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className={cn(
                "text-sm",
                feature.included ? "text-slate-300" : "text-slate-600"
              )}>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Button 
          className={cn(
            "w-full rounded-xl font-semibold transition-all",
            tier.popular
              ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30"
              : "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20"
          )}
        >
          {tier.cta}
        </Button>
      </Card>
    </div>
  );
}
