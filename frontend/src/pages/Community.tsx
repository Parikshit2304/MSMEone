import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Users, 
  MessageSquare, 
  Briefcase, 
  UserPlus, 
  Search,
  Filter,
  Building,
  Heart,
  Eye,
  Calendar,
  MapPin
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface CommunityPost {
  id: string;
  title: string;
  content: string;
  type: string;
  category: string;
  tags: string[];
  views: number;
  likes: number;
  createdAt: string;
  user: {
    businessName: string;
    zone?: {
      name: string;
      code: string;
    };
  };
  responses: Array<{
    id: string;
    content: string;
    createdAt: string;
  }>;
}

const Community: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'all' | 'collaboration' | 'tenders' | 'jobs'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Mock data for demonstration
  const mockPosts: CommunityPost[] = [
    {
      id: '1',
      title: 'Looking for Manufacturing Partner for Food Processing',
      content: 'We are a food processing MSME looking for a manufacturing partner with FSSAI license and capacity for 1000 kg/day production. Interested in long-term collaboration.',
      type: 'collaboration',
      category: 'manufacturing',
      tags: ['food-processing', 'manufacturing', 'partnership'],
      views: 45,
      likes: 8,
      createdAt: '2025-01-10T10:00:00Z',
      user: {
        businessName: 'Delhi Food Products Pvt Ltd',
        zone: {
          name: 'Okhla Industrial Area',
          code: 'OKH'
        }
      },
      responses: [
        {
          id: '1',
          content: 'We have FSSAI license and required capacity. Please contact us.',
          createdAt: '2025-01-10T11:00:00Z'
        }
      ]
    },
    {
      id: '2',
      title: 'Government Tender: Supply of Office Furniture',
      content: 'Delhi Government tender for supply of office furniture worth ₹50 lakhs. Deadline: 25th January 2025. EMD: ₹1 lakh.',
      type: 'tender',
      category: 'services',
      tags: ['government-tender', 'furniture', 'supply'],
      views: 120,
      likes: 15,
      createdAt: '2025-01-08T09:00:00Z',
      user: {
        businessName: 'Delhi Procurement Department',
        zone: {
          name: 'Central Delhi',
          code: 'CEN'
        }
      },
      responses: []
    },
    {
      id: '3',
      title: 'Hiring: Production Manager for Textile Unit',
      content: 'We are hiring an experienced Production Manager for our textile manufacturing unit in Bawana. 5+ years experience required. Salary: ₹8-12 LPA.',
      type: 'job',
      category: 'manufacturing',
      tags: ['hiring', 'production-manager', 'textiles'],
      views: 78,
      likes: 12,
      createdAt: '2025-01-05T14:00:00Z',
      user: {
        businessName: 'Bawana Textiles Ltd',
        zone: {
          name: 'Bawana Industrial Area',
          code: 'BAW'
        }
      },
      responses: [
        {
          id: '1',
          content: 'I have 7 years experience in textile production. Please share more details.',
          createdAt: '2025-01-05T15:00:00Z'
        },
        {
          id: '2',
          content: 'Interested candidate here. Can we schedule an interview?',
          createdAt: '2025-01-06T10:00:00Z'
        }
      ]
    }
  ];

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'collaboration':
        return 'bg-blue-100 text-blue-800';
      case 'tender':
        return 'bg-green-100 text-green-800';
      case 'job':
        return 'bg-purple-100 text-purple-800';
      case 'announcement':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'collaboration':
        return <UserPlus className="h-4 w-4" />;
      case 'tender':
        return <Briefcase className="h-4 w-4" />;
      case 'job':
        return <Users className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const filteredPosts = mockPosts.filter(post => {
    const matchesTab = activeTab === 'all' || post.type === activeTab;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    
    return matchesTab && matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          MSME Community Hub
        </h1>
        <p className="text-purple-100 text-lg">
          Connect, collaborate, and grow with fellow MSMEs in your zone and beyond
        </p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Members</p>
              <p className="text-2xl font-bold text-gray-900">2,450</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Posts</p>
              <p className="text-2xl font-bold text-gray-900">1,280</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Tenders</p>
              <p className="text-2xl font-bold text-gray-900">45</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <UserPlus className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Collaborations</p>
              <p className="text-2xl font-bold text-gray-900">180</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search posts, collaborations, tenders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="">All Categories</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="services">Services</option>
              <option value="trading">Trading</option>
              <option value="technology">Technology</option>
            </select>
          </div>

          {/* Post Type Tabs */}
          <div className="flex space-x-2">
            {[
              { key: 'all', label: 'All Posts' },
              { key: 'collaboration', label: 'Collaborations' },
              { key: 'tender', label: 'Tenders' },
              { key: 'job', label: 'Jobs' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === key
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getPostTypeColor(post.type)}`}>
                    {getPostTypeIcon(post.type)}
                    <span className="capitalize">{post.type}</span>
                  </span>
                  
                  {post.user.zone && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {post.user.zone.code}
                    </span>
                  )}
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-3 line-clamp-2">
                  {post.content}
                </p>

                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Building className="h-4 w-4" />
                    <span>{post.user.businessName}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Eye className="h-4 w-4" />
                    <span>{post.views} views</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Heart className="h-4 w-4" />
                    <span>{post.likes} likes</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <MessageSquare className="h-4 w-4" />
                    <span>{post.responses.length} responses</span>
                  </div>
                </div>

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition-colors">
                  View Details
                </button>
                <button className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded hover:bg-gray-200 transition-colors">
                  Respond
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No posts found
            </h3>
            <p className="text-gray-600 mb-6">
              Be the first to start a conversation in the community
            </p>
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
              Create Post
            </button>
          </div>
        )}
      </div>

      {/* Create Post Button */}
      {/* <div className="fixed bottom-24 left-6 z-40">
        <button className="bg-purple-600 text-white p-4 rounded-full shadow-lg hover:bg-purple-700 transition-colors">
          <MessageSquare className="h-6 w-6" />
        </button>
      </div> */}

      {/* Community Guidelines */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">
          Community Guidelines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-blue-900 mb-2">Do's</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Be respectful and professional</li>
              <li>• Provide accurate business information</li>
              <li>• Share genuine collaboration opportunities</li>
              <li>• Help fellow MSMEs with advice and support</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-2">Don'ts</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Post spam or irrelevant content</li>
              <li>• Share false or misleading information</li>
              <li>• Engage in discriminatory behavior</li>
              <li>• Violate intellectual property rights</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;