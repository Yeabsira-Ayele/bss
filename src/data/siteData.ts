import type {
  ContactChannel,
  FeatureItem,
  HeroBubble,
  HowItWorksStep,
  InstallStep,
  NavItem,
  PreviewRecipient,
  SiteConfig,
} from '../types/site';

// Fill in apkUrl before putting the site online.
export const SITE_CONFIG: SiteConfig = {
  appName: 'OneSend',
  developerName: 'Yeabsira Ayele',
  apkUrl: '', // e.g. "sms-sender.apk" or a full https link
  contactEmail: 'yeabsiraayele42@gmail.com',
  location: 'Addis Ababa, Ethiopia',
};

export const DESKTOP_NAV_ITEMS: NavItem[] = [
  { label: 'Home', mobileLabel: 'Home', href: '#home', icon: 'home' },
  {
    label: 'Features',
    mobileLabel: 'Features',
    href: '#features',
    icon: 'features',
  },
  {
    label: 'How it works',
    mobileLabel: 'How it works',
    href: '#how',
    icon: 'how',
  },
  {
    label: 'Contact',
    mobileLabel: 'Contact',
    href: '#contact',
    icon: 'contact',
  },
];

export const HERO_BUBBLES: HeroBubble[] = [
  { id: 'b1', text: 'ሰላም! 👋' },
  { id: 'b2', text: '✓ Delivered ' },
  { id: 'b3', text: 'Meeting on Sunday' },
];

export const INITIAL_SENT_COUNT = 2;
export const PREVIEW_INTERVAL_MS = 1300;

export const PREVIEW_RECIPIENTS: PreviewRecipient[] = [
  
  { id: 'hana', name: 'ሃና በቀለ' },
  { id: 'gemechu', name: 'Gammachuu Beekumaa' },
  { id: 'bereket', name: 'በረኸት ገብረመድህን' },
  { id: 'matiwos', name: 'Maatiwoos Manaa' },
  { id: 'amina', name: 'Aamina Cabdi' },
  { id: 'meron', name: 'Meron Tadesse' },
  { id: 'farah', name: 'Faarax Maxamed' },

];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: 1,
    title: 'Add people',
    description:
      'Import an Excel or CSV file, pick phone contacts, use a saved group, reuse people from past sends or type a number.',
  },
  {
    stepNumber: 2,
    title: 'Write your message',
    description:
      'Type in English or Amharic. The app shows how many SMS parts it takes.',
  },
  {
    stepNumber: 3,
    title: 'Send and follow',
    description:
      'Messages go one by one from your SIM, and you see what was sent, what is waiting and what failed.',
  },
];


export const INSTALL_STEPS: InstallStep[] = [
  {
    stepNumber: 1,
    title: 'Download',
    description: 'Get the APK file.',
  },
  {
    stepNumber: 2,
    title: 'Open',
    description: 'Find the downloaded file.',
  },
  {
    stepNumber: 3,
    title: 'Allow',
    description: 'Allow installation if Android asks.',
  },
  {
    stepNumber: 4,
    title: 'Install',
    description: 'Install and open OneSend.',
  },
];

export const RECIPIENT_FEATURES: FeatureItem[] = [
  {
    id: 'contacts',
    title: 'Phone Contacts',
    description:
      "Select recipients directly from your phone's contact list.",
    tag: 'Device list',
  },
  {
    id: 'import',
    title: 'Import CSV & Excel',
    description:
      'Import multiple contacts from CSV and Excel files instead of adding them individually.',
    tag: 'Spreadsheet',
  },
  {
    id: 'manual',
    title: 'Manual Contact Entry',
    description:
      'Add recipients manually by entering their names and phone numbers.',
    tag: 'Quick add',
  },
  {
    id: 'groups',
    title: 'Contact Groups',
    description:
      'Create, organize, and save groups of contacts. Select an existing group whenever you want to send another message to the same recipients.',
    tag: 'Reusable',
  },
  {
    id: 'history',
    title: 'Activity History',
    description:
      'Select and reuse recipients from previous SMS sending activities without having to add them again.',
    tag: 'Past lists',
  },
 
  {
    id: 'personal',
    title: 'Personal Messages',
    description:
      "Write one message in Amharic or English and include each recipient's name.",
    tag: '{name}',
  },
  {
    id: 'progress',
    title: 'Live Progress',
    description:
      'Follow your send and see which messages were sent, failed or cancelled.',
    tag: 'Status tracking',
  },
  {
    id: 'control',
    title: 'Pause, Cancel & Retry',
    description:
      'Pause, resume or cancel a send, and retry messages that failed.',
    tag: 'Full control',
  },
  {
    id: 'sim',
    title: 'Dual SIM Support',
    description:
      'Choose which SIM sends your messages on phones with two SIM cards.',
    tag: 'Your number',
  },
  {
    id: 'limit',
    title: 'Daily Limit',
    description:
      'Set a daily SMS limit and a pause between messages for more careful sending.',
    tag: 'Paced sending',
  },
  {
    id: 'privacy',
    title: 'Private by Design',
    description:
      'No account needed. Your contacts and history are stored on your phone.',
    tag: 'On your phone',
  },
    {
    id: 'offline',
    title: 'Works Without Internet',
    description:
      'No Wi-Fi or mobile data needed. SMS is sent through your mobile network using your SIM.',
    tag: 'No data needed',
  },

];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@yabi0721',
    href: 'https://t.me/yabi0721',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Yeabsira Ayele',
    href: 'https://www.linkedin.com/in/yeabsira-ayele-509a84377',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    value: '@YeabAyele',
    href: 'https://x.com/YeabAyele',
  },
  {
    id: 'email',
    label: 'Email',
    value: 'yeabsiraayele42@gmail.com',
    href: 'mailto:yeabsiraayele42@gmail.com',
  },
];
