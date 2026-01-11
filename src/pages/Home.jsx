import React, { useEffect } from "react";
import { useLoaderData, Link } from "react-router";
import { Heart, Users, MapPin, Star, ArrowRight } from "lucide-react";

export default function Home() {
  const listings = useLoaderData() || [];

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="relative bg-base-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-base-content mb-6">
              Find Your Perfect <span className="text-secondary">Roommate</span>
            </h1>
            <p className="text-lg text-base-content/70 max-w-2xl mx-auto mb-8">
              Connect with compatible people looking to share a room or an apartment. Safe, verified, and easy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/browse-lists" className="btn btn-secondary btn-lg">
                Get Started
              </Link>
              <Link to="/about" className="btn btn-outline btn-secondary btn-lg">
                Learn More
              </Link>
            </div>
          </div>

          {/* Featured Listings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {listings.slice(0, 3).map((listing, i) => (
              <div key={i} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
                <figure className="aspect-video w-full overflow-hidden">
                  <img
                    src={listing.image || "https://placehold.co/600x400/E5E7EB/6B7280?text=No+Image"}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                </figure>
                <div className="card-body p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="card-title text-lg font-semibold text-base-content">{listing.title}</h3>
                      <p className="text-sm text-base-content/70 flex items-center gap-1 mt-1">
                        <MapPin className="w-4 h-4 text-secondary" />
                        {listing.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-base-content/80 mb-2">${listing.rent}/month • {listing.roomType}</p>
                  <div className="badge badge-secondary badge-sm mb-4">{listing.availability}</div>
                  <Link to={`/card-details/${listing._id}`} className="btn btn-secondary w-full btn-sm">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 bg-base-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-base-content mb-4">How It Works</h2>
            <p className="text-lg text-base-content/70">Three simple steps to find your ideal roommate</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Create Your Profile",
                description: "Tell us about yourself, your lifestyle, and what you're looking for in a roommate.",
                icon: Users,
              },
              {
                step: "02",
                title: "Browse & Connect",
                description: "Discover compatible profiles using our platform.",
                icon: Heart,
              },
              {
                step: "03",
                title: "Meet & Move In",
                description: "Message, meet-up, and find your perfect match.",
                icon: MapPin,
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="text-center">
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center">
                        <Icon className="w-10 h-10 text-secondary" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-secondary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                        {item.step}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-base-content mb-3">{item.title}</h3>
                  <p className="text-base-content/70">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Roomate */}
      <section className="py-16 sm:py-24 bg-base-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-base-content mb-6">Why Choose Roomate?</h2>
              <div className="space-y-6">
                {[
                  { title: "Verified Profiles", description: "All users are verified to ensure safety and trust" },
                  {
                    title: "Smart Matching",
                    description: "We help you find compatible roommates based on lifestyle and preferences",
                  },
                  {
                    title: "Secure Messaging",
                    description: "Keep your conversations private and secure on our platform",
                  },
                  {
                    title: "Move-In Support",
                    description: "We guide you through the entire process until move-in day",
                  },
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <Star className="w-6 h-6 text-secondary mt-1" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-base-content mb-2">{feature.title}</h3>
                      <p className="text-base-content/70">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-base-300 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
                alt="Young adults in apartment"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Find Your Roommate?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of people who have found their perfect living situation on Roomate.
          </p>
          <Link to="/register" className="btn btn-lg bg-base-100 hover:bg-base-200 text-secondary font-semibold border-0">
            Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
