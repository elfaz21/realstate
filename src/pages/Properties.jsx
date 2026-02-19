import React, { useState, useEffect } from 'react';
import { Filter, Search, MapPin, Bed, Bath, Square, ArrowRight, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { properties } from '../data/mockData';
import { Link, useSearchParams } from 'react-router-dom';

const Properties = () => {
    const [searchParams] = useSearchParams();
    const [filterOpen, setFilterOpen] = useState(false);
    const [filteredProperties, setFilteredProperties] = useState(properties);
    const [filters, setFilters] = useState({
        location: searchParams.get('location') || '',
        minPrice: '',
        maxPrice: '',
        type: [],
        minBeds: ''
    });

    // Sync URL search params with filters
    useEffect(() => {
        const locationParam = searchParams.get('location');
        if (locationParam) {
            setFilters(prev => ({ ...prev, location: locationParam }));
        }
    }, [searchParams]);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Handle Filter Changes
    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1); // Reset to first page on filter change
    };

    const handleTypeChange = (type) => {
        setFilters(prev => {
            const newTypes = prev.type.includes(type)
                ? prev.type.filter(t => t !== type)
                : [...prev.type, type];
            return { ...prev, type: newTypes };
        });
        setCurrentPage(1);
    };

    // Filter Logic
    useEffect(() => {
        let result = properties;

        // Location Filter
        if (filters.location) {
            result = result.filter(property =>
                property.location.toLowerCase().includes(filters.location.toLowerCase())
            );
        }

        // Price Filter (Simple numeric extraction from string "45,000,000 ETB")
        if (filters.minPrice) {
            result = result.filter(property => {
                const propertyPrice = parseInt(property.price.replace(/[^\d]/g, ''));
                const minPrice = parseInt(filters.minPrice.toString().replace(/[^\d]/g, ''));
                return !isNaN(minPrice) ? propertyPrice >= minPrice : true;
            });
        }
        if (filters.maxPrice) {
            result = result.filter(property => {
                const propertyPrice = parseInt(property.price.replace(/[^\d]/g, ''));
                const maxPrice = parseInt(filters.maxPrice.toString().replace(/[^\d]/g, ''));
                return !isNaN(maxPrice) ? propertyPrice <= maxPrice : true;
            });
        }

        // Type Filter
        if (filters.type.length > 0) {
            result = result.filter(property => filters.type.includes(property.type));
        }

        // Bedrooms Filter
        if (filters.minBeds) {
            if (filters.minBeds === '5+') {
                result = result.filter(property => property.beds >= 5);
            } else {
                result = result.filter(property => property.beds >= parseInt(filters.minBeds));
            }
        }

        setFilteredProperties(result);
    }, [filters]);

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProperties = filteredProperties.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className="pt-24 pb-12 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">
                        Properties in Addis Ababa <span className="text-gray-500 text-lg font-normal">({filteredProperties.length})</span>
                    </h1>
                    <div className="flex gap-4 w-full md:w-auto">
                        <Button
                            variant="outline"
                            className="md:hidden"
                            onClick={() => setFilterOpen(!filterOpen)}
                            icon={Filter}
                        >
                            Filters
                        </Button>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className={`lg:w-1/4 ${filterOpen ? 'block' : 'hidden lg:block'}`}>
                        <Card className="p-6 sticky top-24">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold">Filters</h3>
                                <Filter size={20} className="text-gray-400" />
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                                    <Input
                                        placeholder="e.g. Bole, CMC"
                                        value={filters.location}
                                        onChange={(e) => handleFilterChange('location', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (ETB)</label>
                                    <div className="flex items-center gap-2">
                                        <Input
                                            placeholder="Min"
                                            value={filters.minPrice}
                                            onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                                        />
                                        <span className="text-gray-400">-</span>
                                        <Input
                                            placeholder="Max"
                                            value={filters.maxPrice}
                                            onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                                    <div className="space-y-2">
                                        {['House', 'Apartment', 'Villa', 'Condo', 'Commercial', 'Studio'].map((type) => (
                                            <label key={type} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    className="rounded text-orange-600 focus:ring-orange-500"
                                                    checked={filters.type.includes(type)}
                                                    onChange={() => handleTypeChange(type)}
                                                />
                                                <span className="text-gray-600">{type}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                                    <div className="flex gap-2 flex-wrap">
                                        {[1, 2, 3, 4, '5+'].map((num) => (
                                            <button
                                                key={num}
                                                onClick={() => handleFilterChange('minBeds', num === filters.minBeds ? '' : num)}
                                                className={`w-10 h-10 rounded-lg border transition-colors ${filters.minBeds === num
                                                    ? 'bg-orange-600 text-white border-orange-600'
                                                    : 'border-gray-200 hover:border-orange-500 hover:text-orange-500'
                                                    }`}
                                            >
                                                {num}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <Button
                                    className="w-full"
                                    variant="outline"
                                    onClick={() => setFilters({ location: '', minPrice: '', maxPrice: '', type: [], minBeds: '' })}
                                >
                                    Reset Filters
                                </Button>
                            </div>
                        </Card>
                    </aside>

                    {/* Property Grid */}
                    <div className="lg:w-3/4">
                        {currentProperties.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {currentProperties.map((property) => (
                                    <Link to={`/properties/${property.id}`} key={property.id} className="block">
                                        <Card hoverEffect className="overflow-hidden group h-full">
                                            <div className="relative h-60 overflow-hidden">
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
                                                        <span className="text-sm font-medium">{property.beds}</span>
                                                    </div>
                                                    <div className="flex items-center text-gray-600">
                                                        <Bath size={20} className="mr-2 text-orange-500" />
                                                        <span className="text-sm font-medium">{property.baths}</span>
                                                    </div>
                                                    <div className="flex items-center text-gray-600">
                                                        <Square size={20} className="mr-2 text-orange-500" />
                                                        <span className="text-sm font-medium">{property.sqft}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">No properties found</h3>
                                <p className="text-gray-600">Try adjusting your filters to see more results.</p>
                            </div>
                        )}

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="mt-12 flex justify-center items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={currentPage === 1}
                                    onClick={() => paginate(currentPage - 1)}
                                >
                                    <ArrowLeft size={16} className="mr-1" /> Previous
                                </Button>

                                {[...Array(totalPages)].map((_, i) => (
                                    <Button
                                        key={i + 1}
                                        variant={currentPage === i + 1 ? "primary" : "outline"}
                                        size="sm"
                                        onClick={() => paginate(i + 1)}
                                    >
                                        {i + 1}
                                    </Button>
                                ))}

                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={currentPage === totalPages}
                                    onClick={() => paginate(currentPage + 1)}
                                >
                                    Next <ArrowRight size={16} className="ml-1" />
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Properties;
