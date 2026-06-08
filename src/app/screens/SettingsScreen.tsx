import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Moon,
  Bell,
  Shield,
  CreditCard,
  User,
  HelpCircle,
  FileText,
  LogOut,
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeProvider';

interface SettingsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

const settingSections = [
  {
    title: 'General',
    items: [
      {
        id: 'language',
        icon: Globe,
        label: 'Language',
        value: 'English',
        type: 'navigate',
      },
      {
        id: 'darkMode',
        icon: Moon,
        label: 'Dark Mode',
        type: 'toggle',
      },
      {
        id: 'notifications',
        icon: Bell,
        label: 'Notifications',
        type: 'navigate',
      },
    ],
  },
  {
    title: 'Account',
    items: [
      {
        id: 'profile',
        icon: User,
        label: 'Edit Profile',
        type: 'navigate',
      },
      {
        id: 'security',
        icon: Shield,
        label: 'Security & Privacy',
        type: 'navigate',
      },
      {
        id: 'payment',
        icon: CreditCard,
        label: 'Payment Methods',
        type: 'navigate',
      },
    ],
  },
  {
    title: 'Support',
    items: [
      {
        id: 'help',
        icon: HelpCircle,
        label: 'Help Center',
        type: 'navigate',
      },
      {
        id: 'terms',
        icon: FileText,
        label: 'Terms & Conditions',
        type: 'navigate',
      },
      {
        id: 'privacy',
        icon: FileText,
        label: 'Privacy Policy',
        type: 'navigate',
      },
    ],
  },
];

export default function SettingsScreen({ onNavigate }: SettingsScreenProps) {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b px-4 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('profile')}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {settingSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * sectionIndex }}
          >
            <h2 className="font-bold text-sm text-muted-foreground mb-3 px-2">
              {section.title}
            </h2>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-0">
                {section.items.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className={`${index !== section.items.length - 1 ? 'border-b' : ''}`}
                    >
                      <button
                        onClick={() => {
                          if (item.type === 'navigate') {
                            onNavigate(item.id);
                          }
                        }}
                        className="w-full p-4 flex items-center gap-4 hover:bg-accent/50 transition-colors"
                      >
                        <Icon className="w-5 h-5 text-muted-foreground" />
                        <span className="flex-1 text-left font-medium">{item.label}</span>
                        {item.type === 'toggle' ? (
                          <Switch
                            checked={item.id === 'darkMode' ? theme === 'dark' : false}
                            onCheckedChange={item.id === 'darkMode' ? toggleTheme : undefined}
                            onClick={(e) => e.stopPropagation()}
                          />
                        ) : (
                          <>
                            {item.value && (
                              <span className="text-sm text-muted-foreground">{item.value}</span>
                            )}
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button className="w-full p-4 rounded-2xl bg-destructive/10 text-destructive font-medium flex items-center justify-center gap-2">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </motion.div>

        {/* App Version */}
        <p className="text-center text-xs text-muted-foreground">Version 1.0.0</p>
      </div>
    </div>
  );
}
