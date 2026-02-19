import React from 'react';
import { Mail, Phone, Instagram, Linkedin, Twitter } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Agents = () => {
    const agents = [
        {
            id: 1,
            name: "Abebe Kebede",
            role: "Senior Real Estate Agent",
            image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "+251 911 234 567",
            email: "abebe@addishomes.com"
        },
        {
            id: 2,
            name: "Sara Tesfaye",
            role: "Luxury Property Specialist",
            image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "+251 912 345 678",
            email: "sara@addishomes.com"
        },
        {
            id: 3,
            name: "Dawit Alemu",
            role: "Residential Sales",
            image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "+251 913 456 789",
            email: "dawit@addishomes.com"
        },
        {
            id: 4,
            name: "Helen Berhane",
            role: "Commercial Real Estate",
            image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "+251 914 567 890",
            email: "helen@addishomes.com"
        }
    ];


    return (
        <div className="pt-24 pb-12 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Agents</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Our team of experienced real estate professionals is dedicated to helping you find your perfect home.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {agents.map((agent) => (
                        <Card key={agent.id} className="overflow-hidden text-center group" hoverEffect>
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={agent.image}
                                    alt={agent.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                    <div className="flex justify-center gap-4 text-white">
                                        <a href="#" className="hover:text-orange-400"><Instagram size={20} /></a>
                                        <a href="#" className="hover:text-orange-400"><Linkedin size={20} /></a>
                                        <a href="#" className="hover:text-orange-400"><Twitter size={20} /></a>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{agent.name}</h3>
                                <p className="text-orange-600 text-sm font-medium mb-4">{agent.role}</p>
                                <div className="space-y-2">
                                    <Button variant="outline" size="sm" className="w-full" icon={Phone}>
                                        Call Now
                                    </Button>
                                    <Button variant="ghost" size="sm" className="w-full" icon={Mail}>
                                        Email Agent
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Agents;
