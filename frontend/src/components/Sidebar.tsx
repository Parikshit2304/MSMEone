import React, { Children } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  FileText, 
  Award, 
  CreditCard, 
  Upload, 
  HelpCircle,
  Building,
  CheckCircle,
  Clock,
  AlertTriangle,
  MapPin,
  TrendingUp,
  Users,
  Plane
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Sidebar: React.FC = () => {
  const { t } = useLanguage();

  const navigation = [
    {
      name: t('nav.dashboard'),
      href: '/dashboard',
      icon: Home,
      current: false,
    },
    {
      name: 'My Registrations',
      href: '#',
      icon: Building,
      current: false,
      children: [
        { name: 'MSME Registration', href: '/registration', icon: FileText },
        // { name: 'GST Registration', href: '#', icon: FileText },
        // { name: 'FSSAI License', href: '#', icon: FileText },
        // { name: 'DPCC Consent', href: '#', icon: FileText },
      ],
    },
    {
      name: 'Compliance Tracker',
      href: '/compliance',
      icon: CheckCircle,
      current: false,
    },
    {
      name: 'Zonal Information',
      href: '#',
      icon: Building,
      current: false,
      children: [
            {
      name: t('nav.zones'),
      href: '/zones',
      icon: MapPin,
      current: false,
    },
    {
      name: t('nav.credit'),
      href: '/credit',
      icon: TrendingUp,
      current: false,
    },
    {
      name: 'Export/Import',
      href: '/exim',
      icon: Plane,
      current: false,
    },
   {
      name: "Insolvency",
      href: '/insolvency',
      icon: AlertTriangle,
      current: false,
    },
    {
      name: 'Community',
      href: '/community',
      icon: Users,
      current: false,
    }

      ]
    },

    {
      name: t('nav.schemes'),
      href: '/schemes',
      icon: Award,
      current: false,
    },
    {
      name: t('nav.ubic'),
      href: '/ubic',
      icon: CreditCard,
      current: false,
    },
    {
      name: t('nav.documents'),
      href: '/documents',
      icon: Upload,
      current: false,
    },

    {
      name: t('nav.support'),
      href: '/support',
      icon: HelpCircle,
      current: false,
    },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:pt-16">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white border-r border-gray-200 px-6 pb-4">
          <nav className="flex flex-1 flex-col pt-6">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item) => (
                    <li key={item.name}>
                      {!item.children ? (
                        <NavLink
                          to={item.href}
                          className={({ isActive }) =>
                            `group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors ${
                              isActive
                                ? 'bg-blue-50 text-blue-600'
                                : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                            }`
                          }
                        >
                          <item.icon className="h-5 w-5 shrink-0" />
                          {item.name}
                        </NavLink>
                      ) : (
                        <div>
                          <div className="group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold text-gray-700">
                            <item.icon className="h-5 w-5 shrink-0" />
                            {item.name}
                          </div>
                          <ul className="mt-1 ml-8 space-y-1">
                            {item.children.map((child) => (
                              <li key={child.name}>
                                <NavLink
                                  to={child.href}
                                  className={({ isActive }) =>
                                    `group flex gap-x-3 rounded-md p-2 text-sm leading-6 transition-colors ${
                                      isActive
                                        ? 'bg-blue-50 text-blue-600 font-semibold'
                                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                                    }`
                                  }
                                >
                                  <child.icon className="h-4 w-4 shrink-0" />
                                  {child.name}
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
              
              {/* Quick Links Footer */}
              <li className="mt-auto border-t border-gray-200 pt-4">
                <div className="text-xs font-semibold leading-6 text-gray-400 uppercase tracking-wide">
                  External Portals
                </div>
                <ul className="mt-2 space-y-1">
                  <li>
                    <a
                      href="https://gst.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-blue-600 group flex gap-x-3 rounded-md p-2 text-sm leading-6"
                    >
                      GST Portal
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://fssai.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-blue-600 group flex gap-x-3 rounded-md p-2 text-sm leading-6"
                    >
                      FSSAI Portal
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://udyamregistration.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-blue-600 group flex gap-x-3 rounded-md p-2 text-sm leading-6"
                    >
                      Udyam Portal
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;