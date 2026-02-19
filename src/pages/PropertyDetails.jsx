import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, ArrowLeft, Check, Phone, Mail, User } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { properties } from '../data/mockData';

const PropertyDetails = () => {
    const { id } = useParams();
    const property = properties.find(p => p.id === parseInt(id)) || properties[0];

    return (
        <div className="pt-24 pb-12 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/properties" className="inline-flex items-center text-gray-600 hover:text-orange-600 mb-6 transition-colors">
                    <ArrowLeft size={20} className="mr-2" />
                    Back to Properties
                </Link>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Main Content */}
                    <div className="lg:w-2/3">
                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-8">
                            <img
                                src={property.image}
                                alt={property.title}
                                className="w-full h-96 md:h-[500px] object-cover"
                            />
                            <div className="p-8">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                                    <div>
                                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                                        <div className="flex items-center text-gray-500">
                                            <MapPin size={20} className="mr-2 text-orange-500" />
                                            <span className="text-lg">{property.location}</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 md:mt-0 text-3xl font-bold text-orange-600">
                                        {property.price}
                                    </div>
                                </div>

                                <div className="flex gap-8 border-y border-gray-100 py-6 mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-orange-50 p-3 rounded-lg text-orange-600">
                                            <Bed size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Bedrooms</p>
                                            <p className="font-bold text-gray-900">{property.beds}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="bg-orange-50 p-3 rounded-lg text-orange-600">
                                            <Bath size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Bathrooms</p>
                                            <p className="font-bold text-gray-900">{property.baths}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="bg-orange-50 p-3 rounded-lg text-orange-600">
                                            <Square size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Square Area</p>
                                            <p className="font-bold text-gray-900">{property.sqft} sqft</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h2 className="text-xl font-bold mb-4">Description</h2>
                                    <p className="text-gray-600 leading-relaxed">
                                        {property.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                                        quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold mb-4">Amenities</h2>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {['Air Conditioning', 'Swimming Pool', 'Central Heating', 'Laundry Room', 'Gym', 'Window Covering'].map((item) => (
                                            <div key={item} className="flex items-center gap-2 text-gray-600">
                                                <Check size={18} className="text-green-500" />
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:w-1/3">
                        <Card className="p-6 sticky top-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                                    <User size={32} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">John Doe</h3>
                                    <p className="text-gray-500 text-sm">Real Estate Agent</p>
                                </div>
                            </div>

                            <div className="space-y-4 mb-6">
                                <Button variant="outline" className="w-full justify-start" icon={Phone}>
                                    (555) 123-4567
                                </Button>
                                <Button variant="outline" className="w-full justify-start" icon={Mail}>
                                    john.doe@estateflow.com
                                </Button>
                            </div>

                            <form className="space-y-4">
                                <h3 className="font-bold text-gray-900">Enquire about this property</h3>
                                <Input placeholder="Your Name" />
                                <Input placeholder="Email Address" type="email" />
                                <Input placeholder="Phone Number" type="tel" />
                                <textarea
                                    className="w-full rounded-xl border border-gray-200 p-4 min-h-[120px] focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 placeholder-gray-400"
                                    placeholder="I'm interested in this property..."
                                ></textarea>
                                <Button className="w-full" variant="primary">Send Message</Button>
                            </form>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
