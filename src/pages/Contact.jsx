import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

const Contact = () => {
    return (
        <div className="pt-24 pb-12 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Have questions about buying or renting? Our team is here to help you every step of the way.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <Card className="p-6 text-center hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mx-auto mb-4">
                                    <Phone size={24} />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Phone</h3>
                                <p className="text-gray-600">+251 11 123 4567</p>
                                <p className="text-gray-600">+251 91 123 4567</p>
                            </Card>
                            <Card className="p-6 text-center hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mx-auto mb-4">
                                    <Mail size={24} />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Email</h3>
                                <p className="text-gray-600">info@addishomes.com</p>
                                <p className="text-gray-600">support@addishomes.com</p>
                            </Card>
                        </div>

                        <Card className="p-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2">Main Office</h3>
                                    <p className="text-gray-600 leading-relaxed mb-4">
                                        Bole Road, Africa Avenue<br />
                                        Addis Ababa, Ethiopia<br />
                                        PO Box 1234
                                    </p>
                                    <Button variant="outline" size="sm">View on Map</Button>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <Card className="p-8">
                        <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="First Name" placeholder="John" />
                                <Input label="Last Name" placeholder="Doe" />
                            </div>
                            <Input label="Email Address" type="email" placeholder="john@example.com" />
                            <Input label="Phone Number" type="tel" placeholder="(555) 000-0000" />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea
                                    className="w-full rounded-xl border border-gray-200 p-4 min-h-[150px] focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 placeholder-gray-400"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>
                            <Button className="w-full" size="lg" icon={Send}>Send Message</Button>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Contact;
