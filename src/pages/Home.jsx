import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Bed, Bath, Square, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { properties } from '../data/mockData';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        navigate(`/properties?location=${encodeURIComponent(searchQuery)}`);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                        alt="Hero Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
                    >
                        Find Your Dream Home <br /> with <span className="text-orange-500">AddisHomes</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl mb-10 text-gray-200"
                    >
                        We have the best listing of luxury apartments, houses, and villas.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="bg-white p-4 rounded-2xl shadow-2xl max-w-3xl mx-auto flex flex-col md:flex-row gap-4"
                    >
                        <div className="flex-1">
                            <Input
                                placeholder="Search by location..."
                                icon={Search}
                                className="border-none bg-gray-50 focus:bg-white"
                                containerClassName="h-full"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                            />
                        </div>
                        <div className="md:w-48">
                            <Button className="w-full h-full" size="lg" onClick={handleSearch}>Search</Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Properties Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Properties</h2>
                            <p className="text-gray-600">Explore our hand-picked selection of premium properties.</p>
                        </div>
                        <Link to="/properties">
                            <Button variant="ghost" className="hidden md:flex">
                                View All <ArrowRight size={20} className="ml-2" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {properties.slice(0, 3).map((property) => (
                            <Card key={property.id} hoverEffect className="overflow-hidden group">
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={property.image}
                                        alt={property.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-orange-600">
                                        {property.type}
                                    </div>
                                    <div className="absolute bottom-4 right-4 bg-orange-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                                        {property.price}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                                        {property.title}
                                    </h3>
                                    <div className="flex items-center text-gray-500 mb-4">
                                        <MapPin size={18} className="mr-2" />
                                        <span className="text-sm">{property.location}</span>
                                    </div>
                                    <div className="flex justify-between border-t border-gray-100 pt-4">
                                        <div className="flex items-center text-gray-600">
                                            <Bed size={20} className="mr-2 text-orange-500" />
                                            <span className="text-sm font-medium">{property.beds} Beds</span>
                                        </div>
                                        <div className="flex items-center text-gray-600">
                                            <Bath size={20} className="mr-2 text-orange-500" />
                                            <span className="text-sm font-medium">{property.baths} Baths</span>
                                        </div>
                                        <div className="flex items-center text-gray-600">
                                            <Square size={20} className="mr-2 text-orange-500" />
                                            <span className="text-sm font-medium">{property.sqft} sqft</span>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Link to="/properties">
                            <Button variant="outline" className="w-full">View All Properties</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-orange-600 text-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Find Your Dream Home?</h2>
                    <p className="text-orange-100 mb-8 max-w-2xl mx-auto text-lg">
                        Join thousands of satisfied clients who have found their perfect property with AddisHomes.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/properties">
                            <Button variant="primary" className="bg-white !text-orange-600 hover:bg-gray-100 shadow-none border-none">
                                Browse Properties
                            </Button>
                        </Link>
                        <Link to="/contact">
                            <Button variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white">
                                Contact an Agent
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
