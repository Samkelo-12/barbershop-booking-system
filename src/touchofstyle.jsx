import React, { useState, useMemo } from 'react';
import {
  Scissors,
  Calendar,
  Clock,
  User,
  BarChart3,
  CheckCircle2,
  Star,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  AlertCircle,
  Plus,
  Coffee,
  DollarSign,
  TrendingUp,
  UserCheck,
  XCircle,
  Phone,
  Mail,
  FileText,
  SlidersHorizontal,
  Award,
  Sun,
  Moon,
  MapPin,
  MessageCircle,
  Camera,
  Store,
  ExternalLink,
  X,
  Check,
  Menu,
  Users,
  Image as ImageIcon,
  Home
} from 'lucide-react';

// ============================================================================
// 1. EASY SHOP, PHOTO & MENU CUSTOMIZATION CONFIG
// Drop your real photos into your project's `public/images/` folder and update
// the paths below. If a file isn't added yet, a clean styled preview renders
// automatically so nothing ever looks broken!
// ============================================================================
const SHOP_CONFIG = {
  brandName: 'Touch of Style',
  tagline: 'Where Perfection Meets Style',
  heroHeadline: 'Precision Fades. Sharp Lineups. Zero Wait.',
  heroSubheadline:
    'Master barbers, hot-towel straight-razor finishes, and instant online chair booking—built for gents who respect their time.',
  address: 'Shop 14, Mooi River Mall, Mooi River, KwaZulu-Natal, South Africa',
  phoneDisplay: '+27 72 418 9021',
  whatsappNumber: '27724189021', // International format without '+' for wa.me links
  openHour: 9, // 09:00
  closeHour: 18, // 18:00
  slotStepMinutes: 15,
  dailyCapacityMinutesPerBarber: 495,
  hours: [
    { day: 'Monday', time: '09:00 – 18:00', dayIndex: 1 },
    { day: 'Tuesday', time: '09:00 – 18:00', dayIndex: 2 },
    { day: 'Wednesday', time: '09:00 – 18:00', dayIndex: 3 },
    { day: 'Thursday', time: '09:00 – 19:00', dayIndex: 4 },
    { day: 'Friday', time: '08:30 – 19:30', dayIndex: 5 },
    { day: 'Saturday', time: '08:00 – 17:00', dayIndex: 6 },
    { day: 'Sunday', time: '09:00 – 14:00', dayIndex: 0 }
  ]
};

const SHOP_IMAGES = {
  heroShop: '/images/hero-shop.jpg',
  barber1: '/images/barber-1.jpg',
  barber2: '/images/barber-2.jpg',
  barber3: '/images/barber-3.jpg',
  cut1: '/images/cut-1.jpg',
  cut2: '/images/cut-2.jpg',
  cut3: '/images/cut-3.jpg',
  cut4: '/images/cut-4.jpg',
  cut5: '/images/cut-5.jpg',
  cut6: '/images/cut-6.jpg'
};

const SERVICES = [
  {
    id: 'skin-fade',
    name: 'Signature Skin Fade',
    category: 'Fades & Cuts',
    duration: 45,
    price: 150,
    description: 'Precision zero-gap fade, scissor crown work, and crisp straight-razor neck finish.',
    popular: true
  },
  {
    id: 'beard-trim',
    name: 'Beard Sculpt & Razor Lineup',
    category: 'Beard & Shave',
    duration: 20,
    price: 80,
    description: 'Sculpted beard shaping, razor cheek & neckline detailing, and nourishing cedarwood oil.',
    popular: false
  },
  {
    id: 'full-cut-beard',
    name: 'The Gold VIP (Cut + Beard)',
    category: 'VIP Combos',
    duration: 60,
    price: 210,
    description: 'Our flagship signature haircut paired with full beard sculpting and eucalyptus hot towel.',
    popular: true
  },
  {
    id: 'hot-towel-shave',
    name: 'Royal Hot Towel Shave',
    category: 'Beard & Shave',
    duration: 30,
    price: 120,
    description: 'Traditional straight-razor shave with essential oil steam towels and cooling post-shave balm.',
    popular: false
  },
  {
    id: 'scissor-crop',
    name: 'Classic Scissor Cut & Taper',
    category: 'Fades & Cuts',
    duration: 40,
    price: 140,
    description: 'Tailored textured crop or classic side-part with clean tapered edges and styling.',
    popular: false
  },
  {
    id: 'father-son',
    name: 'Gents & Junior Duo',
    category: 'VIP Combos',
    duration: 60,
    price: 240,
    description: 'Back-to-back sharp cuts for dad and son (under 14) with crisp lineups.',
    popular: false
  }
];

const BARBERS = [
  {
    id: 'thabo',
    name: 'Thabo Mokoena',
    role: 'Master Barber & Founder',
    experience: '9 Yrs Exp',
    rating: 4.9,
    reviews: 142,
    specialty: 'Zero-Gap Skin Fades & Razor Art',
    bio: 'Known across Jozi for surgical fades and razor-sharp hairlines that grow out clean.',
    photo: SHOP_IMAGES.barber1,
    initials: 'TM',
    accent: 'from-yellow-400 to-amber-500'
  },
  {
    id: 'kyle',
    name: 'Kyle van der Merwe',
    role: 'Senior Stylist',
    experience: '6 Yrs Exp',
    rating: 4.8,
    reviews: 98,
    specialty: 'Scissor Crops & Beard Sculpting',
    bio: 'Specialist in textured scissor work, medium-length flow, and tailored beard geometry.',
    photo: SHOP_IMAGES.barber2,
    initials: 'KV',
    accent: 'from-amber-400 to-yellow-500'
  },
  {
    id: 'sipho',
    name: 'Sipho Ndlovu',
    role: 'Classic Barber',
    experience: '7 Yrs Exp',
    rating: 4.9,
    reviews: 116,
    specialty: 'Hot Towel Shaves & Tapers',
    bio: 'Old-school straight-razor craftsmanship blended with modern low and mid tapers.',
    photo: SHOP_IMAGES.barber3,
    initials: 'SN',
    accent: 'from-yellow-300 to-amber-500'
  }
];

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Mid Skin Fade & Razor Part',
    category: 'Fades',
    barberId: 'thabo',
    serviceId: 'skin-fade',
    src: SHOP_IMAGES.cut1,
    caption: '0.0 foil finish blended seamlessly into a textured crop.'
  },
  {
    id: 'gal-2',
    title: 'Full Beard Sculpt & Hot Towel',
    category: 'Beard & Lineup',
    barberId: 'kyle',
    serviceId: 'beard-trim',
    src: SHOP_IMAGES.cut2,
    caption: 'Crisp cheek lines, tapered sideburns, and cedarwood beard conditioning.'
  },
  {
    id: 'gal-3',
    title: 'The Gold VIP Transformation',
    category: 'Fades',
    barberId: 'thabo',
    serviceId: 'full-cut-beard',
    src: SHOP_IMAGES.cut3,
    caption: 'High drop fade paired with a sharp beard box-up.'
  },
  {
    id: 'gal-4',
    title: 'Black & Gold Lounge Chairs',
    category: 'Shop Vibe',
    barberId: 'any',
    serviceId: 'full-cut-beard',
    src: SHOP_IMAGES.cut4,
    caption: 'Custom matte-black hydraulic chairs, espresso bar, and curated playlist.'
  },
  {
    id: 'gal-5',
    title: 'Straight-Razor Neck & Cheek Detail',
    category: 'Beard & Lineup',
    barberId: 'sipho',
    serviceId: 'hot-towel-shave',
    src: SHOP_IMAGES.cut5,
    caption: 'Traditional steam towel prep for zero irritation and glass-smooth edges.'
  },
  {
    id: 'gal-6',
    title: 'Classic Taper & Textured Top',
    category: 'Shop Vibe',
    barberId: 'kyle',
    serviceId: 'scissor-crop',
    src: SHOP_IMAGES.cut6,
    caption: 'Clean business-ready taper finished with matte clay.'
  }
];

const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Lerato Khumalo',
    service: 'Signature Skin Fade',
    barber: 'Thabo Mokoena',
    rating: 5,
    text: 'Best fade in Joburg, hands down. Booked online in 30 seconds, walked straight into the chair with zero waiting.'
  },
  {
    id: 'rev-2',
    author: 'Marcus Botha',
    service: 'The Gold VIP (Cut + Beard)',
    barber: 'Kyle van der Merwe',
    rating: 5,
    text: 'The hot towel beard sculpt is unmatched. Shop vibe is super clean, great music, and the attention to detail is next level.'
  },
  {
    id: 'rev-3',
    author: 'Bongani Zulu',
    service: 'Royal Hot Towel Shave',
    barber: 'Sipho Ndlovu',
    rating: 5,
    text: 'Sipho took his time with the straight razor and steam towels. Walked out feeling like a million bucks.'
  }
];

// ============================================================================
// DATE & TIME UTILITIES
// ============================================================================
const getDateString = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (dateStr) => {
  const todayStr = getDateString(0);
  const tomorrowStr = getDateString(1);
  if (dateStr === todayStr) return 'Today';
  if (dateStr === tomorrowStr) return 'Tomorrow';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-ZA', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
};

const timeToMinutes = (timeStr) => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

const minutesToTime = (totalMinutes) => {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

const SHOP_OPEN_MIN = SHOP_CONFIG.openHour * 60;
const SHOP_CLOSE_MIN = SHOP_CONFIG.closeHour * 60;
const SLOT_STEP_MIN = SHOP_CONFIG.slotStepMinutes;

const INITIAL_BOOKINGS = [
  {
    id: 'BK-101',
    barberId: 'thabo',
    serviceId: 'skin-fade',
    serviceName: 'Signature Skin Fade',
    price: 150,
    duration: 45,
    date: getDateString(0),
    startTime: '09:00',
    clientName: 'Lerato Khumalo',
    clientPhone: '072 418 9021',
    notes: '0.5 guard on sides, keep length on top',
    status: 'Completed',
    isBlock: false
  },
  {
    id: 'BK-102',
    barberId: 'thabo',
    serviceId: 'full-cut-beard',
    serviceName: 'The Gold VIP (Cut + Beard)',
    price: 210,
    duration: 60,
    date: getDateString(0),
    startTime: '10:30',
    clientName: 'Marcus Botha',
    clientPhone: '083 551 3340',
    notes: 'Sharp lineup, sensitive skin',
    status: 'Checked In',
    isBlock: false
  },
  {
    id: 'BLK-01',
    barberId: 'thabo',
    serviceId: 'break',
    serviceName: 'Lunch Break',
    price: 0,
    duration: 45,
    date: getDateString(0),
    startTime: '13:00',
    clientName: 'Barber Break',
    clientPhone: '-',
    notes: 'Scheduled lunch break',
    status: 'Blocked',
    isBlock: true
  },
  {
    id: 'BK-103',
    barberId: 'thabo',
    serviceId: 'beard-trim',
    serviceName: 'Beard Sculpt & Razor Lineup',
    price: 80,
    duration: 20,
    date: getDateString(0),
    startTime: '15:00',
    clientName: 'Kabelo Molefe',
    clientPhone: '076 902 1184',
    notes: 'Natural cheek line',
    status: 'Upcoming',
    isBlock: false
  },
  {
    id: 'BK-104',
    barberId: 'kyle',
    serviceId: 'full-cut-beard',
    serviceName: 'The Gold VIP (Cut + Beard)',
    price: 210,
    duration: 60,
    date: getDateString(0),
    startTime: '09:30',
    clientName: 'Devon Govender',
    clientPhone: '082 310 7782',
    notes: 'Scissor crop + beard oil finish',
    status: 'Completed',
    isBlock: false
  },
  {
    id: 'BLK-02',
    barberId: 'kyle',
    serviceId: 'break',
    serviceName: 'Lunch Break',
    price: 0,
    duration: 45,
    date: getDateString(0),
    startTime: '12:30',
    clientName: 'Barber Break',
    clientPhone: '-',
    notes: 'Scheduled lunch break',
    status: 'Blocked',
    isBlock: true
  },
  {
    id: 'BK-105',
    barberId: 'kyle',
    serviceId: 'skin-fade',
    serviceName: 'Signature Skin Fade',
    price: 150,
    duration: 45,
    date: getDateString(0),
    startTime: '14:00',
    clientName: 'Jaco Pretorius',
    clientPhone: '071 843 2290',
    notes: 'Mid skin fade',
    status: 'No-Show',
    isBlock: false
  },
  {
    id: 'BK-106',
    barberId: 'sipho',
    serviceId: 'hot-towel-shave',
    serviceName: 'Royal Hot Towel Shave',
    price: 120,
    duration: 30,
    date: getDateString(0),
    startTime: '10:00',
    clientName: 'Bongani Zulu',
    clientPhone: '079 612 4409',
    notes: 'Extra steam towel',
    status: 'Completed',
    isBlock: false
  },
  {
    id: 'BLK-03',
    barberId: 'sipho',
    serviceId: 'break',
    serviceName: 'Lunch Break',
    price: 0,
    duration: 45,
    date: getDateString(0),
    startTime: '13:30',
    clientName: 'Barber Break',
    clientPhone: '-',
    notes: 'Scheduled lunch break',
    status: 'Blocked',
    isBlock: true
  },
  {
    id: 'BK-107',
    barberId: 'sipho',
    serviceId: 'skin-fade',
    serviceName: 'Signature Skin Fade',
    price: 150,
    duration: 45,
    date: getDateString(0),
    startTime: '16:00',
    clientName: 'Tshepo Dlamini',
    clientPhone: '061 229 8831',
    notes: 'High taper fade',
    status: 'Upcoming',
    isBlock: false
  }
];

// ============================================================================
// REUSABLE VISUAL COMPONENTS
// ============================================================================
function StraightRazorIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 6L9 13" />
      <path d="M21 6l-3-2-10 6 2 3 11-7z" />
      <circle cx="7" cy="14" r="2" />
      <path d="M5.5 15.5L3 20" />
    </svg>
  );
}

function BarberStripeAccent({ lightMode = false }) {
  return (
    <div
      aria-hidden="true"
      className="h-1.5 w-full opacity-95"
      style={{
        backgroundImage: lightMode
          ? 'repeating-linear-gradient(135deg, #EAB308 0px, #EAB308 10px, #18181B 10px, #18181B 20px, #FACC15 20px, #FACC15 30px, #FEF08A 30px, #FEF08A 40px)'
          : 'repeating-linear-gradient(135deg, #FACC15 0px, #FACC15 10px, #09090B 10px, #09090B 20px, #EAB308 20px, #EAB308 30px, #27272A 30px, #27272A 40px)'
      }}
    />
  );
}

/**
 * SmartPhotoSlot:
 * Displays your real image from `src` when present, and smoothly renders a styled
 * Black & Gold barbershop placeholder with the expected filename badge if the
 * file hasn't been dropped into `/public/images/` yet.
 */
function SmartPhotoSlot({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  initials,
  className = 'w-full h-64',
  variant = 'cut'
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center text-center p-5 bg-gradient-to-br from-zinc-900 via-[#121216] to-zinc-950 border border-yellow-400/25 select-none ${className}`}
      >
        {/* Decorative subtle grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #facc15 1px, transparent 0)',
            backgroundSize: '20px 20px'
          }}
        />
        <div className="relative z-10 flex flex-col items-center max-w-[230px]">
          {initials ? (
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500 text-zinc-950 font-black text-xl flex items-center justify-center shadow-lg shadow-yellow-400/20 mb-3">
              {initials}
            </div>
          ) : (
            <div className="w-12 h-12 rounded-2xl bg-yellow-400/15 border border-yellow-400/40 text-yellow-400 flex items-center justify-center mb-3">
              {variant === 'shop' ? (
                <Scissors className="w-6 h-6" />
              ) : (
                <Camera className="w-6 h-6" />
              )}
            </div>
          )}
          <p className="text-sm font-extrabold text-zinc-100">{fallbackTitle || alt}</p>
          {fallbackSubtitle && (
            <p className="text-[11px] text-zinc-400 mt-1 leading-snug">{fallbackSubtitle}</p>
          )}
          {src && (
            <span className="mt-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-zinc-950/90 text-yellow-400/90 border border-yellow-400/30">
              Photo slot: {src}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function BladeAndCoBooking() {
  // Top-level system role: 'client-site' | 'barber' | 'owner'
  const [systemRole, setSystemRole] = useState('client-site');

  // Client-site multi-page navigation tab:
  // 'home' | 'services' | 'barbers' | 'gallery' | 'visit' | 'book'
  const [clientTab, setClientTab] = useState('home');

  // Responsive mobile hamburger menu drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Light / High-Contrast Yellow toggle (defaults to obsidian Black & Gold)
  const [lightContrast, setLightContrast] = useState(false);

  // Shared live bookings state across Client, Barber & Owner views
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);

  // Toast notification banner
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  // --- STOREFRONT GALLERY FILTER & LIGHTBOX STATE ---
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  // --- CLIENT BOOKING WIZARD STATE ---
  const [wizardStep, setWizardStep] = useState(1);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [selectedBarberId, setSelectedBarberId] = useState('any');
  const [selectedDate, setSelectedDate] = useState(getDateString(0));
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [assignedBarberForSlot, setAssignedBarberForSlot] = useState(null);
  const [clientForm, setClientForm] = useState({
    name: '',
    phone: '',
    email: '',
    notes: ''
  });
  const [clientFormError, setClientFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Helper to jump from any Storefront button straight into the Booking Wizard
  const startBookingFromStorefront = ({
    serviceId = null,
    barberId = null,
    notePreset = ''
  } = {}) => {
    setConfirmedBooking(null);
    setSelectedTimeSlot(null);
    setAssignedBarberForSlot(null);
    setClientFormError('');
    setMobileMenuOpen(false);

    if (serviceId) {
      const foundService = SERVICES.find((s) => s.id === serviceId);
      if (foundService) setSelectedService(foundService);
    }

    if (barberId) {
      setSelectedBarberId(barberId);
    }

    if (notePreset) {
      setClientForm((prev) => ({ ...prev, notes: notePreset }));
    }

    // Jump straight to Date & Time if both service & barber were picked, or step 2/1
    if (serviceId && barberId && barberId !== 'any') {
      setWizardStep(3);
    } else if (serviceId) {
      setWizardStep(2);
    } else {
      setWizardStep(1);
    }

    setSystemRole('client-site');
    setClientTab('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateClientTab = (tabId) => {
    setSystemRole('client-site');
    setClientTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- BARBER DASHBOARD STATE ---
  const [dashboardBarberId, setDashboardBarberId] = useState('thabo');
  const [dashboardDate, setDashboardDate] = useState(getDateString(0));
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [blockForm, setBlockForm] = useState({
    type: 'Walk-in Cut',
    startTime: '11:30',
    duration: 30,
    notes: 'Walk-in client'
  });

  // Next 7 days for date selection
  const availableDates = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const dateStr = getDateString(i);
      const [y, m, d] = dateStr.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      return {
        dateStr,
        dayName:
          i === 0
            ? 'Today'
            : i === 1
            ? 'Tmrw'
            : dt.toLocaleDateString('en-ZA', { weekday: 'short' }),
        dayNum: d,
        monthShort: dt.toLocaleDateString('en-ZA', { month: 'short' })
      };
    });
  }, []);

  // --- DYNAMIC SLOT AVAILABILITY ENGINE ---
  const isBarberAvailable = (barberId, dateStr, startMin, duration) => {
    const endMin = startMin + duration;
    if (startMin < SHOP_OPEN_MIN || endMin > SHOP_CLOSE_MIN) return false;

    const barberDayBookings = bookings.filter(
      (b) =>
        b.barberId === barberId &&
        b.date === dateStr &&
        b.status !== 'No-Show'
    );

    for (const existing of barberDayBookings) {
      const exStart = timeToMinutes(existing.startTime);
      const exEnd = exStart + existing.duration;
      if (startMin < exEnd && endMin > exStart) {
        return false;
      }
    }
    return true;
  };

  const computedTimeSlots = useMemo(() => {
    const slots = [];
    const duration = selectedService ? selectedService.duration : 30;

    for (let t = SHOP_OPEN_MIN; t + duration <= SHOP_CLOSE_MIN; t += SLOT_STEP_MIN) {
      const timeStr = minutesToTime(t);
      const endStr = minutesToTime(t + duration);

      if (selectedBarberId === 'any') {
        const freeBarbers = BARBERS.filter((b) =>
          isBarberAvailable(b.id, selectedDate, t, duration)
        );
        slots.push({
          timeStr,
          endStr,
          available: freeBarbers.length > 0,
          freeBarbers,
          assignedBarber: freeBarbers[0] || null
        });
      } else {
        const isFree = isBarberAvailable(selectedBarberId, selectedDate, t, duration);
        const barberObj = BARBERS.find((b) => b.id === selectedBarberId);
        slots.push({
          timeStr,
          endStr,
          available: isFree,
          freeBarbers: isFree && barberObj ? [barberObj] : [],
          assignedBarber: isFree ? barberObj : null
        });
      }
    }
    return slots;
  }, [bookings, selectedService, selectedBarberId, selectedDate]);

  // Earliest available chair slot today for the live hero badge
  const nextAvailableToday = useMemo(() => {
    const todayStr = getDateString(0);
    for (let t = SHOP_OPEN_MIN; t + 45 <= SHOP_CLOSE_MIN; t += SLOT_STEP_MIN) {
      const freeBarber = BARBERS.find((b) => isBarberAvailable(b.id, todayStr, t, 45));
      if (freeBarber) {
        return {
          time: minutesToTime(t),
          barberName: freeBarber.name.split(' ')[0]
        };
      }
    }
    return null;
  }, [bookings]);

  const handleConfirmClientBooking = (e) => {
    e.preventDefault();
    if (!clientForm.name.trim()) {
      setClientFormError('Please enter your full name.');
      return;
    }
    if (!clientForm.phone.trim()) {
      setClientFormError('Please enter a mobile number for SMS/WhatsApp confirmation.');
      return;
    }
    if (!selectedTimeSlot || !assignedBarberForSlot) {
      setClientFormError('Please select an available time slot first.');
      return;
    }

    const startMin = timeToMinutes(selectedTimeSlot);
    if (
      !isBarberAvailable(
        assignedBarberForSlot.id,
        selectedDate,
        startMin,
        selectedService.duration
      )
    ) {
      setClientFormError('That slot was just taken. Please choose another time.');
      return;
    }

    setClientFormError('');
    const newBooking = {
      id: `BK-${Math.floor(200 + Math.random() * 799)}`,
      barberId: assignedBarberForSlot.id,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      price: selectedService.price,
      duration: selectedService.duration,
      date: selectedDate,
      startTime: selectedTimeSlot,
      clientName: clientForm.name.trim(),
      clientPhone: clientForm.phone.trim(),
      clientEmail: clientForm.email.trim(),
      notes: clientForm.notes.trim() || 'Standard service',
      status: 'Upcoming',
      isBlock: false
    };

    setBookings((prev) => [...prev, newBooking]);
    setConfirmedBooking(newBooking);
    showToast(`Booking ${newBooking.id} confirmed with ${assignedBarberForSlot.name}!`);
  };

  const resetClientWizard = () => {
    setWizardStep(1);
    setSelectedTimeSlot(null);
    setAssignedBarberForSlot(null);
    setConfirmedBooking(null);
    setClientForm({ name: '', phone: '', email: '', notes: '' });
    setClientFormError('');
  };

  // --- BARBER DASHBOARD HANDLERS ---
  const barberSchedule = useMemo(() => {
    return bookings
      .filter((b) => b.barberId === dashboardBarberId && b.date === dashboardDate)
      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
  }, [bookings, dashboardBarberId, dashboardDate]);

  const handleUpdateBookingStatus = (bookingId, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
    );
    showToast(`Updated appointment ${bookingId} to ${newStatus}`);
  };

  const handleAddBlockSlot = (e) => {
    e.preventDefault();
    const startMin = timeToMinutes(blockForm.startTime);
    const duration = Number(blockForm.duration);

    if (!isBarberAvailable(dashboardBarberId, dashboardDate, startMin, duration)) {
      showToast('Conflict: That time overlaps with an existing booking or break.');
      return;
    }

    const isWalkIn = blockForm.type === 'Walk-in Cut';
    const newBlock = {
      id: isWalkIn
        ? `WLK-${Math.floor(10 + Math.random() * 89)}`
        : `BLK-${Math.floor(10 + Math.random() * 89)}`,
      barberId: dashboardBarberId,
      serviceId: isWalkIn ? 'skin-fade' : 'break',
      serviceName: blockForm.type,
      price: isWalkIn ? 150 : 0,
      duration,
      date: dashboardDate,
      startTime: blockForm.startTime,
      clientName: isWalkIn ? 'Walk-in Client' : 'Barber Break',
      clientPhone: isWalkIn ? 'Walk-in' : '-',
      notes: blockForm.notes || blockForm.type,
      status: isWalkIn ? 'Checked In' : 'Blocked',
      isBlock: !isWalkIn
    };

    setBookings((prev) => [...prev, newBlock]);
    setShowBlockModal(false);
    showToast(`${blockForm.type} added at ${blockForm.startTime}`);
  };

  // --- SHOP OWNER ANALYTICS CALCULATIONS ---
  const analytics = useMemo(() => {
    const todayStr = getDateString(0);
    const activeClientBookings = bookings.filter((b) => !b.isBlock);
    const todayClientBookings = activeClientBookings.filter((b) => b.date === todayStr);

    const todayRevenue = todayClientBookings
      .filter((b) => b.status !== 'No-Show')
      .reduce((sum, b) => sum + b.price, 0);

    const totalRevenueAll = activeClientBookings
      .filter((b) => b.status !== 'No-Show')
      .reduce((sum, b) => sum + b.price, 0);

    const totalCount = activeClientBookings.length;
    const noShowCount = activeClientBookings.filter((b) => b.status === 'No-Show').length;
    const noShowRate = totalCount > 0 ? Math.round((noShowCount / totalCount) * 100) : 0;

    const totalBookedMinutesToday = todayClientBookings
      .filter((b) => b.status !== 'No-Show')
      .reduce((sum, b) => sum + b.duration, 0);
    const totalCapacityMinutes =
      BARBERS.length * SHOP_CONFIG.dailyCapacityMinutesPerBarber;
    const utilizationRate = Math.min(
      100,
      Math.round((totalBookedMinutesToday / totalCapacityMinutes) * 100)
    );

    const byBarber = BARBERS.map((barber) => {
      const barberBookings = activeClientBookings.filter(
        (b) => b.barberId === barber.id && b.status !== 'No-Show'
      );
      const revenue = barberBookings.reduce((sum, b) => sum + b.price, 0);
      return {
        ...barber,
        count: barberBookings.length,
        revenue
      };
    }).sort((a, b) => b.revenue - a.revenue);

    const byService = SERVICES.map((service) => {
      const srvBookings = activeClientBookings.filter(
        (b) => b.serviceId === service.id && b.status !== 'No-Show'
      );
      const revenue = srvBookings.reduce((sum, b) => sum + b.price, 0);
      return {
        ...service,
        count: srvBookings.length,
        revenue
      };
    }).sort((a, b) => b.revenue - a.revenue);

    return {
      todayRevenue,
      totalRevenueAll,
      todayCount: todayClientBookings.length,
      totalCount,
      utilizationRate,
      noShowRate,
      noShowCount,
      byBarber,
      byService,
      recentBookings: [...activeClientBookings].reverse()
    };
  }, [bookings]);

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Completed':
        return lightContrast
          ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
          : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
      case 'Checked In':
        return lightContrast
          ? 'bg-yellow-200 text-zinc-950 border-yellow-500'
          : 'bg-yellow-400/20 text-yellow-300 border-yellow-400/40';
      case 'Upcoming':
        return lightContrast
          ? 'bg-amber-100 text-amber-950 border-amber-400'
          : 'bg-amber-500/15 text-amber-200 border-amber-500/30';
      case 'No-Show':
        return lightContrast
          ? 'bg-rose-100 text-rose-900 border-rose-400'
          : 'bg-rose-500/15 text-rose-300 border-rose-500/35';
      default:
        return lightContrast
          ? 'bg-zinc-200 text-zinc-800 border-zinc-400'
          : 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
  };

  // Surface tokens
  const surfaceMain = lightContrast
    ? 'bg-yellow-50/70 text-zinc-950'
    : 'bg-[#09090B] text-zinc-100';
  const surfaceHeader = lightContrast
    ? 'bg-white/95 border-zinc-900/15 text-zinc-950'
    : 'bg-[#09090B]/95 border-yellow-400/20 text-zinc-100';
  const cardClass = lightContrast
    ? 'bg-white border-zinc-900/15 shadow-sm'
    : 'bg-[#111114] border-zinc-800/90 shadow-xl shadow-black/40';
  const insetClass = lightContrast
    ? 'bg-yellow-50/90 border-yellow-400/40'
    : 'bg-zinc-950/90 border-zinc-800/90';
  const mutedText = lightContrast ? 'text-zinc-600' : 'text-zinc-400';
  const subText = lightContrast ? 'text-zinc-700' : 'text-zinc-300';
  const accentText = lightContrast ? 'text-amber-700' : 'text-yellow-400';
  const primaryBtn =
    'bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-zinc-950 font-extrabold hover:brightness-105 shadow-md shadow-yellow-400/20';

  const todayDayIndex = new Date().getDay();
  const whatsappUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${SHOP_CONFIG.brandName}, I'd like to enquire about booking a cut.`
  )}`;

  const CLIENT_NAV_ITEMS = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'services', label: 'Services', icon: Scissors },
    { id: 'barbers', label: 'Barbers', icon: Users },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'visit', label: 'Visit & Reviews', icon: MapPin }
  ];

  return (
    <div
      className={`min-h-screen flex flex-col ${surfaceMain} font-sans antialiased transition-colors duration-200 selection:bg-yellow-400 selection:text-zinc-950`}
    >
      {/* Top Diagonal Barber-Pole Accent Strip */}
      <BarberStripeAccent lightMode={lightContrast} />

      {/* Top Navigation Header */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${surfaceHeader}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-2.5">
          {/* Primary Bar: Brand Logo, Desktop Multi-Page Menu, Book Now CTA & Mobile Drawer Button */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigateClientTab('home')}
              className="flex items-center gap-3 text-left group shrink-0"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500 text-zinc-950 flex items-center justify-center shadow-lg shadow-yellow-400/20 group-hover:scale-105 transition-transform">
                <Scissors className="w-5 h-5 stroke-[2.4]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-base sm:text-lg tracking-tight">
                    {SHOP_CONFIG.brandName}
                  </span>
                  <span className="hidden xl:inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-yellow-400/20 text-yellow-400 border border-yellow-400/40">
                    {SHOP_CONFIG.tagline}
                  </span>
                </div>
                <p className={`text-[11px] flex items-center gap-1.5 ${mutedText}`}>
                  <StraightRazorIcon className={`w-3 h-3 ${accentText}`} />
                  <span>Sandton • Walk-ins &amp; Online Booking</span>
                </p>
              </div>
            </button>

            {/* Desktop Multi-Page Menu (Always accessible so users can jump between pages) */}
            <nav
              aria-label="Main Website Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {CLIENT_NAV_ITEMS.map((item) => {
                const isActive =
                  systemRole === 'client-site' && clientTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateClientTab(item.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                      isActive
                        ? 'bg-yellow-400/15 text-yellow-400 border border-yellow-400/40'
                        : `${mutedText} hover:text-yellow-400 border border-transparent`
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions: Book Now CTA, Theme Toggle & Mobile Hamburger */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateClientTab('book')}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm transition-all ${
                  systemRole === 'client-site' && clientTab === 'book'
                    ? 'bg-yellow-300 text-zinc-950 font-black ring-2 ring-yellow-400/60 shadow-lg shadow-yellow-400/25'
                    : primaryBtn
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Now</span>
              </button>

              <button
                type="button"
                onClick={() => setLightContrast((prev) => !prev)}
                aria-label="Toggle color theme"
                title={
                  lightContrast
                    ? 'Switch to Black & Gold'
                    : 'Switch to Light / Yellow Contrast'
                }
                className={`p-2 rounded-xl border transition-colors ${
                  lightContrast
                    ? 'bg-zinc-900 text-yellow-300 border-zinc-900 hover:bg-zinc-800'
                    : 'bg-zinc-900 text-yellow-400 border-yellow-400/35 hover:border-yellow-400'
                }`}
              >
                {lightContrast ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className={`lg:hidden p-2 rounded-xl border transition-colors ${
                  lightContrast
                    ? 'bg-white border-zinc-300 text-zinc-900'
                    : 'bg-zinc-900 border-zinc-700 text-yellow-400'
                }`}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Hamburger Menu Drawer */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile Navigation Drawer"
              className={`lg:hidden pt-2 pb-1 border-t flex flex-col gap-1.5 ${
                lightContrast ? 'border-zinc-200' : 'border-zinc-800'
              }`}
            >
              {CLIENT_NAV_ITEMS.map((item) => {
                const IconComponent = item.icon;
                const isActive =
                  systemRole === 'client-site' && clientTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateClientTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-extrabold transition-all ${
                      isActive
                        ? 'bg-yellow-400/15 text-yellow-400 border border-yellow-400/40'
                        : `${insetClass} ${subText}`
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <IconComponent className="w-4 h-4 text-yellow-400" />
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-60" />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => navigateClientTab('book')}
                className={`w-full mt-1 py-3 rounded-xl text-sm flex items-center justify-center gap-2 ${primaryBtn}`}
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Chair Now</span>
              </button>
            </nav>
          )}

          {/* Compact Pitch Role Switcher Bar */}
          <div
            className={`flex flex-wrap items-center justify-between gap-2 pt-2 border-t ${
              lightContrast ? 'border-zinc-200' : 'border-zinc-800/80'
            }`}
          >
            <span
              className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 ${mutedText}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>Demo Mode:</span>
            </span>

            <div
              role="tablist"
              aria-label="System Role Switcher"
              className={`inline-flex p-0.5 rounded-xl border gap-1 ${
                lightContrast
                  ? 'bg-yellow-100/80 border-yellow-400/40'
                  : 'bg-zinc-950 border-zinc-800'
              }`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={systemRole === 'client-site'}
                onClick={() => {
                  setSystemRole('client-site');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all ${
                  systemRole === 'client-site'
                    ? primaryBtn
                    : `${mutedText} hover:text-yellow-400`
                }`}
              >
                <Store className="w-3.5 h-3.5 shrink-0" />
                <span>Client Site</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={systemRole === 'barber'}
                onClick={() => {
                  setSystemRole('barber');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all ${
                  systemRole === 'barber'
                    ? primaryBtn
                    : `${mutedText} hover:text-yellow-400`
                }`}
              >
                <Scissors className="w-3.5 h-3.5 shrink-0" />
                <span>Barber Schedule</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={systemRole === 'owner'}
                onClick={() => {
                  setSystemRole('owner');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all ${
                  systemRole === 'owner'
                    ? primaryBtn
                    : `${mutedText} hover:text-yellow-400`
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                <span>Owner Analytics</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Live Toast Feedback Banner */}
      {toastMessage && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 max-w-sm border px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 ${
            lightContrast
              ? 'bg-zinc-950 border-yellow-400 text-yellow-200'
              : 'bg-zinc-900 border-yellow-400/50 text-zinc-100'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 text-yellow-400 shrink-0" />
          <p className="text-xs sm:text-sm font-semibold">{toastMessage}</p>
        </div>
      )}

      {/* =====================================================================
          CLIENT WEBSITE PAGES (Each tab renders as its own dedicated page)
         ===================================================================== */}
      {systemRole === 'client-site' && (
        <div className="flex-1">
          {/* -----------------------------------------------------------------
              TAB 1: HOME PAGE (Focused Hero Banner + Shop Photo + Quick Nav)
             ----------------------------------------------------------------- */}
          {clientTab === 'home' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Hero Left Copy */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/40 text-xs font-extrabold text-yellow-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>
                      Open Today •{' '}
                      {nextAvailableToday
                        ? `Next Chair Free at ${nextAvailableToday.time} (${nextAvailableToday.barberName})`
                        : 'Booking Tomorrow’s Chairs'}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.08]">
                    {SHOP_CONFIG.heroHeadline}
                  </h1>

                  <p className={`text-sm sm:text-lg max-w-2xl leading-relaxed ${mutedText}`}>
                    {SHOP_CONFIG.heroSubheadline}
                  </p>

                  {/* Primary & WhatsApp CTAs */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => startBookingFromStorefront()}
                      className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base transition-all ${primaryBtn}`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Your Chair</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-bold border transition-colors ${
                        lightContrast
                          ? 'bg-white border-zinc-900/20 text-zinc-900 hover:border-emerald-600'
                          : 'bg-zinc-900 border-zinc-700 text-zinc-100 hover:border-emerald-400 hover:text-emerald-300'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      <span>WhatsApp Shop</span>
                    </a>
                  </div>

                  {/* Quick Stats Strip */}
                  <div
                    className={`pt-5 grid grid-cols-3 gap-4 max-w-md border-t ${
                      lightContrast ? 'border-zinc-200' : 'border-zinc-800/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1 text-yellow-400 font-black text-lg sm:text-xl">
                        <span>4.9</span>
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      </div>
                      <p className={`text-xs ${mutedText}`}>350+ Client Reviews</p>
                    </div>
                    <div>
                      <div className="font-black text-lg sm:text-xl">3 Chairs</div>
                      <p className={`text-xs ${mutedText}`}>Master &amp; Senior Barbers</p>
                    </div>
                    <div>
                      <div className="font-black text-lg sm:text-xl text-yellow-400">30 Sec</div>
                      <p className={`text-xs ${mutedText}`}>Instant Slot Lock</p>
                    </div>
                  </div>

                  {/* Quick Page Cards to explore other tabs */}
                  <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { id: 'services', title: 'Services', sub: 'From R80' },
                      { id: 'barbers', title: 'Barbers', sub: '3 Specialists' },
                      { id: 'gallery', title: 'Gallery', sub: 'Lookbook' },
                      { id: 'visit', title: 'Visit & Hours', sub: 'Sandton' }
                    ].map((quick) => (
                      <button
                        key={quick.id}
                        type="button"
                        onClick={() => navigateClientTab(quick.id)}
                        className={`p-3 rounded-2xl border text-left transition-all hover:border-yellow-400/70 group ${cardClass}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black group-hover:text-yellow-400 transition-colors">
                            {quick.title}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-yellow-400" />
                        </div>
                        <p className={`text-[11px] mt-0.5 ${mutedText}`}>{quick.sub}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hero Right Photo Frame */}
                <div className="lg:col-span-5">
                  <div
                    className={`rounded-3xl border-2 border-yellow-400/50 overflow-hidden ${cardClass}`}
                  >
                    <BarberStripeAccent lightMode={lightContrast} />
                    <SmartPhotoSlot
                      src={SHOP_IMAGES.heroShop}
                      alt={`${SHOP_CONFIG.brandName} Barbershop Interior`}
                      fallbackTitle={`${SHOP_CONFIG.brandName} Flagship Chair`}
                      fallbackSubtitle="Drop your main shop photo at public/images/hero-shop.jpg"
                      className="w-full h-72 sm:h-96"
                      variant="shop"
                    />
                    <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-yellow-400">
                          Signature Experience
                        </p>
                        <p className="text-sm font-bold mt-0.5">
                          Hot Towel • Straight Razor • Espresso Bar
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          startBookingFromStorefront({ serviceId: 'full-cut-beard' })
                        }
                        className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-yellow-400/15 text-yellow-400 border border-yellow-400/40 hover:bg-yellow-400 hover:text-zinc-950 transition-colors shrink-0"
                      >
                        Book VIP (R210)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 2: SERVICES & PRICE MENU PAGE
             ----------------------------------------------------------------- */}
          {clientTab === 'services' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-yellow-400">
                    Transparent ZAR Menu
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-black mt-1">
                    Services &amp; Chair Rates
                  </h1>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Select any cut, beard sculpt, or VIP combo to jump directly to open chair times.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startBookingFromStorefront()}
                  className={`self-start sm:self-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5 ${primaryBtn}`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Open Full Booking Wizard</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className={`rounded-2xl border p-5 flex flex-col justify-between transition-all hover:border-yellow-400/70 ${cardClass}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-yellow-400">
                              {service.category}
                            </span>
                            {service.popular && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-yellow-400 text-zinc-950">
                                Popular
                              </span>
                            )}
                          </div>
                          <h2 className="text-lg font-extrabold mt-1">{service.name}</h2>
                        </div>
                        <span className="text-xl font-black text-yellow-400 shrink-0">
                          R{service.price}
                        </span>
                      </div>

                      <p className={`text-xs sm:text-sm mt-2.5 leading-relaxed ${mutedText}`}>
                        {service.description}
                      </p>
                    </div>

                    <div
                      className={`mt-5 pt-4 border-t flex items-center justify-between gap-3 ${
                        lightContrast ? 'border-zinc-200' : 'border-zinc-800/80'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold ${subText}`}
                      >
                        <Clock className="w-3.5 h-3.5 text-yellow-400" />
                        {service.duration} mins
                      </span>

                      <button
                        type="button"
                        onClick={() => startBookingFromStorefront({ serviceId: service.id })}
                        className={`px-3.5 py-2 rounded-xl text-xs transition-all inline-flex items-center gap-1 ${primaryBtn}`}
                      >
                        <span>Book This Cut</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 3: BARBERS PAGE
             ----------------------------------------------------------------- */}
          {clientTab === 'barbers' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-yellow-400">
                    The Crew
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-black mt-1">Meet Your Barbers</h1>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Choose your preferred specialist below or let us assign the first open chair.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startBookingFromStorefront({ barberId: 'any' })}
                  className="self-start sm:self-auto px-4 py-2.5 rounded-xl text-xs font-extrabold bg-yellow-400/15 text-yellow-400 border border-yellow-400/40 hover:bg-yellow-400 hover:text-zinc-950 transition-colors inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Book First Available Barber</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {BARBERS.map((barber) => {
                  const todayStr = getDateString(0);
                  let nextSlotForBarber = null;
                  for (let t = SHOP_OPEN_MIN; t + 45 <= SHOP_CLOSE_MIN; t += SLOT_STEP_MIN) {
                    if (isBarberAvailable(barber.id, todayStr, t, 45)) {
                      nextSlotForBarber = minutesToTime(t);
                      break;
                    }
                  }

                  return (
                    <article
                      key={barber.id}
                      className={`rounded-3xl border overflow-hidden flex flex-col justify-between transition-all hover:border-yellow-400/70 ${cardClass}`}
                    >
                      <div>
                        <div className="relative">
                          <SmartPhotoSlot
                            src={barber.photo}
                            alt={barber.name}
                            initials={barber.initials}
                            fallbackTitle={barber.name}
                            fallbackSubtitle={`${barber.role} • Add photo at ${barber.photo}`}
                            className="w-full h-72"
                            variant="barber"
                          />
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-black bg-zinc-950/90 text-yellow-400 border border-yellow-400/40 flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            {barber.rating} ({barber.reviews})
                          </span>
                          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-zinc-950/90 text-emerald-400 border border-emerald-500/40 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            {nextSlotForBarber
                              ? `Next open today: ${nextSlotForBarber}`
                              : 'Next open: Tomorrow'}
                          </span>
                        </div>

                        <div className="p-5">
                          <div className="flex items-center justify-between gap-2">
                            <h2 className="text-lg font-black">{barber.name}</h2>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-yellow-400/15 text-yellow-400">
                              {barber.experience}
                            </span>
                          </div>
                          <p className={`text-xs font-bold mt-0.5 ${accentText}`}>
                            {barber.role} • {barber.specialty}
                          </p>
                          <p className={`text-xs sm:text-sm mt-3 leading-relaxed ${mutedText}`}>
                            {barber.bio}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 pb-5">
                        <button
                          type="button"
                          onClick={() => startBookingFromStorefront({ barberId: barber.id })}
                          className={`w-full py-3 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 ${primaryBtn}`}
                        >
                          <Scissors className="w-4 h-4" />
                          <span>Book with {barber.name.split(' ')[0]}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 4: GALLERY / LOOKBOOK PAGE
             ----------------------------------------------------------------- */}
          {clientTab === 'gallery' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-yellow-400">
                    Fresh Out The Chair
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-black mt-1">
                    Cut Lookbook &amp; Shop Gallery
                  </h1>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Tap any photo to inspect full-screen, or hit Book This Look to lock in that
                    exact style.
                  </p>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {['All', 'Fades', 'Beard & Lineup', 'Shop Vibe'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGalleryFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${
                        galleryFilter === cat
                          ? 'bg-yellow-400 text-zinc-950 border-yellow-400'
                          : `${insetClass} ${mutedText} hover:text-yellow-400`
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGallery.map((item) => {
                  const barberObj = BARBERS.find((b) => b.id === item.barberId);
                  return (
                    <div
                      key={item.id}
                      className={`group rounded-2xl border overflow-hidden flex flex-col justify-between transition-all hover:border-yellow-400/70 ${cardClass}`}
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxItem(item)}
                        className="text-left block w-full overflow-hidden"
                      >
                        <SmartPhotoSlot
                          src={item.src}
                          alt={item.title}
                          fallbackTitle={item.title}
                          fallbackSubtitle={item.caption}
                          className="w-full h-60 group-hover:scale-105 transition-transform duration-300"
                          variant="cut"
                        />
                      </button>

                      <div className="p-4 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-yellow-400">
                            {item.category}
                            {barberObj ? ` • Cut by ${barberObj.name.split(' ')[0]}` : ''}
                          </span>
                          <h2 className="text-sm font-extrabold truncate mt-0.5">{item.title}</h2>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            startBookingFromStorefront({
                              serviceId: item.serviceId,
                              barberId: item.barberId,
                              notePreset: `Style reference: ${item.title}`
                            })
                          }
                          className="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-yellow-400/15 text-yellow-400 border border-yellow-400/40 hover:bg-yellow-400 hover:text-zinc-950 transition-colors shrink-0"
                        >
                          Book This Look
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Gallery Lightbox Modal */}
              {lightboxItem && (
                <div
                  className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-4"
                  onClick={() => setLightboxItem(null)}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`w-full max-w-lg rounded-3xl border overflow-hidden shadow-2xl ${cardClass}`}
                  >
                    <div className="relative">
                      <SmartPhotoSlot
                        src={lightboxItem.src}
                        alt={lightboxItem.title}
                        fallbackTitle={lightboxItem.title}
                        fallbackSubtitle={lightboxItem.caption}
                        className="w-full h-80"
                        variant="cut"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxItem(null)}
                        aria-label="Close preview"
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-zinc-950/90 text-zinc-100 border border-zinc-700 flex items-center justify-center hover:border-yellow-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-extrabold uppercase text-yellow-400">
                          {lightboxItem.category}
                        </span>
                        <h3 className="text-lg font-black">{lightboxItem.title}</h3>
                        <p className={`text-xs mt-1 ${mutedText}`}>{lightboxItem.caption}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const chosen = lightboxItem;
                          setLightboxItem(null);
                          startBookingFromStorefront({
                            serviceId: chosen.serviceId,
                            barberId: chosen.barberId,
                            notePreset: `Style reference: ${chosen.title}`
                          });
                        }}
                        className={`px-4 py-2.5 rounded-xl text-xs shrink-0 ${primaryBtn}`}
                      >
                        Book This Look
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 5: VISIT & REVIEWS PAGE
             ----------------------------------------------------------------- */}
          {clientTab === 'visit' && (
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
              {/* Top Section: Location, Hours & Quick Contact */}
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-yellow-400">
                  Find Us &amp; Trading Hours
                </span>
                <h1 className="text-2xl sm:text-4xl font-black mt-1">Visit The Shop</h1>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Shop Details & Actions Card */}
                  <div
                    className={`lg:col-span-6 rounded-3xl border p-6 sm:p-7 flex flex-col justify-between gap-6 ${cardClass}`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-yellow-400 text-zinc-950 flex items-center justify-center">
                          <Scissors className="w-5 h-5 stroke-[2.5]" />
                        </div>
                        <div>
                          <h2 className="font-black text-xl tracking-tight">
                            {SHOP_CONFIG.brandName}
                          </h2>
                          <p className="text-xs font-bold text-yellow-400">
                            {SHOP_CONFIG.tagline}
                          </p>
                        </div>
                      </div>

                      <p className={`text-sm leading-relaxed ${mutedText}`}>
                        Walk-ins are always welcome when a chair is open, or lock your exact
                        slot online in 30 seconds with zero waiting.
                      </p>

                      <div className="space-y-3 pt-1 text-sm">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-1" />
                          <span className={subText}>{SHOP_CONFIG.address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
                          <span className={subText}>{SHOP_CONFIG.phoneDisplay}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => startBookingFromStorefront()}
                        className={`px-5 py-3 rounded-xl text-xs sm:text-sm ${primaryBtn}`}
                      >
                        Book Online Now
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border ${insetClass} hover:border-emerald-400`}
                      >
                        <MessageCircle className="w-4 h-4 text-emerald-400" />
                        <span>Chat on WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                      </a>

                      <a
                        href={`tel:${SHOP_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                        className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border ${insetClass} hover:border-yellow-400`}
                      >
                        <Phone className="w-4 h-4 text-yellow-400" />
                        <span>Call Shop</span>
                      </a>
                    </div>
                  </div>

                  {/* Trading Hours Card */}
                  <div className={`lg:col-span-6 rounded-3xl border p-6 sm:p-7 ${cardClass}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
                        <Clock className="w-4 h-4 text-yellow-400" />
                        <span>Trading Hours</span>
                      </h2>
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        Open 7 Days
                      </span>
                    </div>

                    <div className="divide-y divide-zinc-800/60 text-xs sm:text-sm">
                      {SHOP_CONFIG.hours.map((row) => {
                        const isToday = row.dayIndex === todayDayIndex;
                        return (
                          <div
                            key={row.day}
                            className={`py-2.5 flex items-center justify-between ${
                              isToday ? 'text-yellow-400 font-extrabold' : subText
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{row.day}</span>
                              {isToday && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-400 text-zinc-950 font-black">
                                  TODAY
                                </span>
                              )}
                            </span>
                            <span>{row.time}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section: Client Reviews */}
              <div>
                <div className="mb-5">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-yellow-400">
                    Word On The Street
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black mt-1">What Regulars Say</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {REVIEWS.map((rev) => (
                    <div key={rev.id} className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
                      <div className="flex items-center gap-1 text-yellow-400 mb-3">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className={`text-sm leading-relaxed ${subText}`}>
                        &ldquo;{rev.text}&rdquo;
                      </p>
                      <div
                        className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${
                          lightContrast ? 'border-zinc-200' : 'border-zinc-800/80'
                        }`}
                      >
                        <span className="font-extrabold">{rev.author}</span>
                        <span className={mutedText}>{rev.barber}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          )}

          {/* -----------------------------------------------------------------
              TAB 6: BOOK NOW (INTERACTIVE 4-STEP CLIENT BOOKING WIZARD)
             ----------------------------------------------------------------- */}
          {clientTab === 'book' && (
            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
              <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <button
                    type="button"
                    onClick={() => navigateClientTab('home')}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-yellow-400 hover:underline mb-2"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Back to Home</span>
                  </button>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                    Book Your Chair
                  </h1>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Live slot engine prevents double bookings and syncs directly with Barber &amp;
                    Owner views.
                  </p>
                </div>

                {confirmedBooking && (
                  <button
                    type="button"
                    onClick={resetClientWizard}
                    className="self-start sm:self-auto px-4 py-2 rounded-xl text-xs font-bold bg-yellow-400/15 hover:bg-yellow-400/25 text-yellow-400 border border-yellow-400/40 transition-colors"
                  >
                    + Book Another Cut
                  </button>
                )}
              </div>

              {!confirmedBooking && (
                <div className={`mb-8 rounded-2xl border p-3 sm:p-4 ${cardClass}`}>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { num: 1, label: 'Service' },
                      { num: 2, label: 'Barber' },
                      { num: 3, label: 'Date & Time' },
                      { num: 4, label: 'Confirm' }
                    ].map((step) => {
                      const isCompleted = wizardStep > step.num;
                      const isCurrent = wizardStep === step.num;
                      const canJump =
                        step.num < wizardStep || (step.num === 4 && Boolean(selectedTimeSlot));

                      return (
                        <button
                          key={step.num}
                          type="button"
                          disabled={!canJump && !isCurrent}
                          onClick={() => canJump && setWizardStep(step.num)}
                          className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                            isCurrent
                              ? 'bg-yellow-400/15 text-yellow-400 border border-yellow-400/50'
                              : isCompleted
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                              : `${mutedText} border border-transparent cursor-not-allowed opacity-60`
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                              isCurrent
                                ? 'bg-yellow-400 text-zinc-950'
                                : isCompleted
                                ? 'bg-emerald-500/25 text-emerald-400'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {isCompleted ? <Check className="w-3.5 h-3.5" /> : step.num}
                          </span>
                          <span>{step.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {confirmedBooking ? (
                <div
                  className={`rounded-2xl border-2 border-yellow-400/60 overflow-hidden ${cardClass}`}
                >
                  <BarberStripeAccent lightMode={lightContrast} />
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-col items-center text-center max-w-lg mx-auto">
                      <div className="w-16 h-16 rounded-2xl bg-yellow-400/15 border border-yellow-400/40 text-yellow-400 flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <span className="text-xs font-extrabold uppercase tracking-widest text-yellow-400">
                        Slot Locked • Ref #{confirmedBooking.id}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black mt-1">
                        Appointment Confirmed
                      </h2>
                      <p className={`text-sm mt-2 ${mutedText}`}>
                        Your slot is now locked and live in the{' '}
                        <button
                          type="button"
                          onClick={() => setSystemRole('barber')}
                          className="text-yellow-400 underline font-bold hover:text-yellow-300"
                        >
                          Barber Schedule
                        </button>{' '}
                        and{' '}
                        <button
                          type="button"
                          onClick={() => setSystemRole('owner')}
                          className="text-yellow-400 underline font-bold hover:text-yellow-300"
                        >
                          Owner Analytics
                        </button>
                        .
                      </p>
                    </div>

                    <div
                      className={`mt-8 max-w-xl mx-auto rounded-2xl border p-5 sm:p-6 space-y-4 ${insetClass}`}
                    >
                      <div className="flex items-center justify-between pb-4 border-b border-zinc-800/70">
                        <div>
                          <p className={`text-xs ${mutedText}`}>Service</p>
                          <p className="text-base sm:text-lg font-extrabold">
                            {confirmedBooking.serviceName}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`text-xs ${mutedText}`}>Total</p>
                          <p className="text-lg sm:text-xl font-black text-yellow-400">
                            R{confirmedBooking.price}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className={`text-xs ${mutedText}`}>Barber</p>
                          <p className={`font-bold mt-0.5 ${subText}`}>
                            {BARBERS.find((b) => b.id === confirmedBooking.barberId)?.name}
                          </p>
                        </div>
                        <div>
                          <p className={`text-xs ${mutedText}`}>Date &amp; Time</p>
                          <p className={`font-bold mt-0.5 ${subText}`}>
                            {formatDisplayDate(confirmedBooking.date)} at{' '}
                            {confirmedBooking.startTime} ({confirmedBooking.duration}m)
                          </p>
                        </div>
                        <div>
                          <p className={`text-xs ${mutedText}`}>Client</p>
                          <p className={`font-bold mt-0.5 ${subText}`}>
                            {confirmedBooking.clientName}
                          </p>
                        </div>
                        <div>
                          <p className={`text-xs ${mutedText}`}>Contact</p>
                          <p className={`font-bold mt-0.5 ${subText}`}>
                            {confirmedBooking.clientPhone}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetClientWizard}
                        className={`px-6 py-3 rounded-xl text-sm transition-all ${primaryBtn}`}
                      >
                        Book Another Appointment
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDashboardBarberId(confirmedBooking.barberId);
                          setDashboardDate(confirmedBooking.date);
                          setSystemRole('barber');
                        }}
                        className={`px-6 py-3 rounded-xl font-bold text-sm border transition-all ${
                          lightContrast
                            ? 'bg-zinc-900 text-yellow-300 border-zinc-900 hover:bg-zinc-800'
                            : 'bg-zinc-900 text-zinc-100 border-zinc-700 hover:border-yellow-400'
                        }`}
                      >
                        Inspect in Barber Schedule →
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className={`lg:col-span-8 rounded-2xl border p-5 sm:p-7 ${cardClass}`}>
                    {/* STEP 1 */}
                    {wizardStep === 1 && (
                      <div>
                        <h2 className="text-lg sm:text-xl font-extrabold mb-1">
                          1. Choose Your Service
                        </h2>
                        <p className={`text-xs sm:text-sm mb-5 ${mutedText}`}>
                          Available time slots adapt automatically to service duration and ZAR
                          pricing.
                        </p>

                        <div className="space-y-3">
                          {SERVICES.map((service) => {
                            const isSelected = selectedService?.id === service.id;
                            return (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() => {
                                  setSelectedService(service);
                                  setSelectedTimeSlot(null);
                                }}
                                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                                  isSelected
                                    ? 'bg-yellow-400/12 border-yellow-400 shadow-lg shadow-yellow-400/5'
                                    : `${insetClass} hover:border-yellow-400/50`
                                }`}
                              >
                                <div className="space-y-1.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-extrabold text-base sm:text-lg">
                                      {service.name}
                                    </span>
                                    {service.popular && (
                                      <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-yellow-400 text-zinc-950">
                                        Popular
                                      </span>
                                    )}
                                  </div>
                                  <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                                    {service.description}
                                  </p>
                                  <div
                                    className={`inline-flex items-center gap-1.5 text-xs font-semibold pt-1 ${subText}`}
                                  >
                                    <Clock className="w-3.5 h-3.5 text-yellow-400" />
                                    <span>{service.duration} mins</span>
                                  </div>
                                </div>

                                <div className="text-right shrink-0">
                                  <span className="text-lg sm:text-xl font-black text-yellow-400">
                                    R{service.price}
                                  </span>
                                  <div className="mt-2">
                                    <span
                                      className={`inline-flex w-6 h-6 rounded-full items-center justify-center border text-xs ${
                                        isSelected
                                          ? 'bg-yellow-400 border-yellow-400 text-zinc-950 font-black'
                                          : 'border-zinc-600 text-transparent'
                                      }`}
                                    >
                                      ✓
                                    </span>
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-6 flex justify-end">
                          <button
                            type="button"
                            onClick={() => setWizardStep(2)}
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm transition-all ${primaryBtn}`}
                          >
                            Continue to Barber
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 2 */}
                    {wizardStep === 2 && (
                      <div>
                        <h2 className="text-lg sm:text-xl font-extrabold mb-1">
                          2. Select Barber or First Available
                        </h2>
                        <p className={`text-xs sm:text-sm mb-5 ${mutedText}`}>
                          Choose a specialist or pick First Available for the earliest open chair.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedBarberId('any');
                              setSelectedTimeSlot(null);
                            }}
                            className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                              selectedBarberId === 'any'
                                ? 'bg-yellow-400/12 border-yellow-400'
                                : `${insetClass} hover:border-yellow-400/50`
                            }`}
                          >
                            <div className="w-12 h-12 rounded-xl bg-yellow-400 text-zinc-950 flex items-center justify-center shrink-0">
                              <Sparkles className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="font-extrabold text-base">First Available</p>
                              <p className="text-xs text-yellow-400 font-bold mt-0.5">
                                Earliest open chair across all barbers
                              </p>
                              <p className={`text-xs mt-1.5 ${mutedText}`}>
                                Automatically assigns an open barber for your selected slot.
                              </p>
                            </div>
                          </button>

                          {BARBERS.map((barber) => {
                            const isSelected = selectedBarberId === barber.id;
                            return (
                              <button
                                key={barber.id}
                                type="button"
                                onClick={() => {
                                  setSelectedBarberId(barber.id);
                                  setSelectedTimeSlot(null);
                                }}
                                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                                  isSelected
                                    ? 'bg-yellow-400/12 border-yellow-400'
                                    : `${insetClass} hover:border-yellow-400/50`
                                }`}
                              >
                                <div
                                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${barber.accent} text-zinc-950 font-black text-sm flex items-center justify-center shrink-0`}
                                >
                                  {barber.initials}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-extrabold text-base truncate">
                                    {barber.name}
                                  </p>
                                  <div className="flex items-center gap-1.5 text-xs text-yellow-400 font-bold mt-0.5">
                                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                                    <span>{barber.rating}</span>
                                    <span className={`font-normal ${mutedText}`}>
                                      ({barber.reviews}) • {barber.role}
                                    </span>
                                  </div>
                                  <p className={`text-xs mt-1.5 line-clamp-1 ${mutedText}`}>
                                    {barber.specialty}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-6 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setWizardStep(1)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                              lightContrast
                                ? 'bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-100'
                                : 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                            }`}
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                          </button>
                          <button
                            type="button"
                            onClick={() => setWizardStep(3)}
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm transition-all ${primaryBtn}`}
                          >
                            Select Date &amp; Time
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3 */}
                    {wizardStep === 3 && (
                      <div>
                        <h2 className="text-lg sm:text-xl font-extrabold mb-1">
                          3. Pick Date &amp; Available Time Slot
                        </h2>
                        <p className={`text-xs sm:text-sm mb-5 ${mutedText}`}>
                          Showing{' '}
                          <span className="text-yellow-400 font-bold">
                            {selectedService.duration}-min
                          </span>{' '}
                          slots with zero overlap against bookings, walk-ins, or lunch breaks.
                        </p>

                        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-6">
                          {availableDates.map((d) => {
                            const isSelected = selectedDate === d.dateStr;
                            return (
                              <button
                                key={d.dateStr}
                                type="button"
                                onClick={() => {
                                  setSelectedDate(d.dateStr);
                                  setSelectedTimeSlot(null);
                                }}
                                className={`py-2.5 px-1 rounded-xl border text-center transition-all ${
                                  isSelected
                                    ? 'bg-yellow-400 border-yellow-400 text-zinc-950 font-black shadow-md shadow-yellow-400/20'
                                    : `${insetClass} hover:border-yellow-400/50`
                                }`}
                              >
                                <div className="text-[10px] sm:text-xs uppercase opacity-80">
                                  {d.dayName}
                                </div>
                                <div className="text-sm sm:text-base font-black mt-0.5">
                                  {d.dayNum}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        <div
                          className={`flex flex-wrap items-center justify-between gap-2 mb-3 text-xs ${mutedText}`}
                        >
                          <span>
                            Open Slots ({computedTimeSlots.filter((s) => s.available).length}{' '}
                            available)
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                              Selected
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 border border-zinc-500" />
                              Open
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-800 opacity-40" />
                              Booked/Break
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-72 overflow-y-auto pr-1">
                          {computedTimeSlots.map((slot) => {
                            const isSelected = selectedTimeSlot === slot.timeStr;
                            return (
                              <button
                                key={slot.timeStr}
                                type="button"
                                disabled={!slot.available}
                                onClick={() => {
                                  setSelectedTimeSlot(slot.timeStr);
                                  setAssignedBarberForSlot(slot.assignedBarber);
                                }}
                                className={`py-2.5 px-2 rounded-xl border text-center transition-all ${
                                  !slot.available
                                    ? 'bg-zinc-950/50 border-zinc-900 text-zinc-600 line-through cursor-not-allowed'
                                    : isSelected
                                    ? 'bg-yellow-400 border-yellow-400 text-zinc-950 font-black shadow-md shadow-yellow-400/20'
                                    : `${insetClass} hover:border-yellow-400 hover:text-yellow-400 font-bold`
                                }`}
                              >
                                <div className="text-xs sm:text-sm">{slot.timeStr}</div>
                                {slot.available && selectedBarberId === 'any' && (
                                  <div
                                    className={`text-[10px] mt-0.5 truncate ${
                                      isSelected ? 'text-zinc-950 font-extrabold' : mutedText
                                    }`}
                                  >
                                    {slot.assignedBarber?.name.split(' ')[0]}
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-6 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setWizardStep(2)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                              lightContrast
                                ? 'bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-100'
                                : 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                            }`}
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                          </button>
                          <button
                            type="button"
                            disabled={!selectedTimeSlot}
                            onClick={() => setWizardStep(4)}
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm transition-all ${
                              selectedTimeSlot
                                ? primaryBtn
                                : 'bg-zinc-800 text-zinc-500 font-bold cursor-not-allowed'
                            }`}
                          >
                            Enter Your Details
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 4 */}
                    {wizardStep === 4 && (
                      <form onSubmit={handleConfirmClientBooking} noValidate>
                        <h2 className="text-lg sm:text-xl font-extrabold mb-1">
                          4. Client Details &amp; Confirmation
                        </h2>
                        <p className={`text-xs sm:text-sm mb-5 ${mutedText}`}>
                          Confirming immediately locks your time slot and updates the shop schedule.
                        </p>

                        {clientFormError && (
                          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs sm:text-sm flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{clientFormError}</span>
                          </div>
                        )}

                        <div className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className={`block text-xs font-bold mb-1.5 ${subText}`}>
                                Full Name *
                              </label>
                              <div className="relative">
                                <User className="w-4 h-4 text-yellow-400/80 absolute left-3.5 top-3.5" />
                                <input
                                  type="text"
                                  placeholder="e.g. Siphesihle Nkosi"
                                  value={clientForm.name}
                                  onChange={(e) =>
                                    setClientForm({ ...clientForm, name: e.target.value })
                                  }
                                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:border-yellow-400 ${insetClass}`}
                                />
                              </div>
                            </div>

                            <div>
                              <label className={`block text-xs font-bold mb-1.5 ${subText}`}>
                                Mobile Number *
                              </label>
                              <div className="relative">
                                <Phone className="w-4 h-4 text-yellow-400/80 absolute left-3.5 top-3.5" />
                                <input
                                  type="tel"
                                  placeholder="e.g. 073 812 4590"
                                  value={clientForm.phone}
                                  onChange={(e) =>
                                    setClientForm({ ...clientForm, phone: e.target.value })
                                  }
                                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:border-yellow-400 ${insetClass}`}
                                />
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className={`block text-xs font-bold mb-1.5 ${subText}`}>
                              Email Address (Optional)
                            </label>
                            <div className="relative">
                              <Mail className="w-4 h-4 text-yellow-400/80 absolute left-3.5 top-3.5" />
                              <input
                                type="email"
                                placeholder="client@example.co.za"
                                value={clientForm.email}
                                onChange={(e) =>
                                  setClientForm({ ...clientForm, email: e.target.value })
                                }
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:border-yellow-400 ${insetClass}`}
                              />
                            </div>
                          </div>

                          <div>
                            <label className={`block text-xs font-bold mb-1.5 ${subText}`}>
                              Style / Guard Notes
                            </label>
                            <div className="relative">
                              <FileText className="w-4 h-4 text-yellow-400/80 absolute left-3.5 top-3.5" />
                              <input
                                type="text"
                                placeholder="e.g. Low skin fade, keep beard natural"
                                value={clientForm.notes}
                                onChange={(e) =>
                                  setClientForm({ ...clientForm, notes: e.target.value })
                                }
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:border-yellow-400 ${insetClass}`}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setWizardStep(3)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                              lightContrast
                                ? 'bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-100'
                                : 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                            }`}
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                          </button>
                          <button
                            type="submit"
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm transition-all ${primaryBtn}`}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Confirm &amp; Lock Slot (R{selectedService.price})
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Live Booking Summary Sidebar */}
                  <aside
                    className={`lg:col-span-4 rounded-2xl border p-5 sm:p-6 sticky top-28 ${cardClass}`}
                  >
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-yellow-400 mb-4">
                      <StraightRazorIcon className="w-3.5 h-3.5" />
                      <span>Booking Summary</span>
                    </div>

                    <div className="space-y-3.5 text-sm">
                      <div className="flex items-start justify-between gap-2 pb-3 border-b border-zinc-800/70">
                        <div>
                          <p className={`text-xs ${mutedText}`}>Service</p>
                          <p className="font-extrabold mt-0.5">{selectedService.name}</p>
                          <p className={`text-xs mt-0.5 ${mutedText}`}>
                            {selectedService.duration} mins
                          </p>
                        </div>
                        <span className="font-black text-yellow-400 text-base">
                          R{selectedService.price}
                        </span>
                      </div>

                      <div className="pb-3 border-b border-zinc-800/70">
                        <p className={`text-xs ${mutedText}`}>Barber</p>
                        <p className={`font-bold mt-0.5 ${subText}`}>
                          {selectedBarberId === 'any'
                            ? assignedBarberForSlot
                              ? `First Available (${assignedBarberForSlot.name})`
                              : 'First Available'
                            : BARBERS.find((b) => b.id === selectedBarberId)?.name}
                        </p>
                      </div>

                      <div>
                        <p className={`text-xs ${mutedText}`}>Date &amp; Time</p>
                        <p className={`font-bold mt-0.5 ${subText}`}>
                          {formatDisplayDate(selectedDate)}
                          {selectedTimeSlot ? ` • ${selectedTimeSlot}` : ' • Select time'}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`mt-5 p-3 rounded-xl border flex items-center gap-2.5 text-xs ${insetClass} ${mutedText}`}
                    >
                      <ShieldCheck className="w-4 h-4 text-yellow-400 shrink-0" />
                      <span>Instant slot lock prevents double-booked chairs.</span>
                    </div>
                  </aside>
                </div>
              )}
            </main>
          )}
        </div>
      )}

      {/* =====================================================================
          ROLE 2: BARBER SCHEDULE DASHBOARD
         ===================================================================== */}
      {systemRole === 'barber' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-yellow-400">
                <Scissors className="w-3.5 h-3.5" />
                <span>Chair Operations &amp; Walk-In Control</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black mt-1">Barber Chair Dashboard</h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className={`flex items-center gap-1 p-1 rounded-xl border ${
                  lightContrast
                    ? 'bg-yellow-100/80 border-yellow-400/40'
                    : 'bg-zinc-950 border-zinc-800'
                }`}
              >
                {BARBERS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setDashboardBarberId(b.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                      dashboardBarberId === b.id
                        ? 'bg-yellow-400 text-zinc-950'
                        : `${mutedText} hover:text-yellow-400`
                    }`}
                  >
                    {b.name.split(' ')[0]}
                  </button>
                ))}
              </div>

              <select
                aria-label="Select schedule date"
                value={dashboardDate}
                onChange={(e) => setDashboardDate(e.target.value)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold outline-none focus:border-yellow-400 ${insetClass}`}
              >
                {availableDates.map((d) => (
                  <option key={d.dateStr} value={d.dateStr}>
                    {formatDisplayDate(d.dateStr)} ({d.dateStr})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setShowBlockModal(true)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs transition-all ${primaryBtn}`}
              >
                <Plus className="w-4 h-4" />
                Walk-in / Block Break
              </button>
            </div>
          </div>

          {(() => {
            const activeBarberObj = BARBERS.find((b) => b.id === dashboardBarberId);
            const clientCuts = barberSchedule.filter((b) => !b.isBlock);
            const barberRev = clientCuts
              .filter((b) => b.status !== 'No-Show')
              .reduce((sum, b) => sum + b.price, 0);

            return (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
                <div className={`rounded-2xl border p-4 ${cardClass}`}>
                  <p className={`text-xs ${mutedText}`}>Barber in Chair</p>
                  <p className="text-base sm:text-lg font-black mt-1 truncate">
                    {activeBarberObj?.name}
                  </p>
                  <p className="text-xs text-yellow-400 font-bold mt-0.5">
                    {activeBarberObj?.role}
                  </p>
                </div>

                <div className={`rounded-2xl border p-4 ${cardClass}`}>
                  <p className={`text-xs ${mutedText}`}>Appointments</p>
                  <p className="text-xl sm:text-2xl font-black mt-1">{clientCuts.length}</p>
                  <p className={`text-xs mt-0.5 ${mutedText}`}>
                    {formatDisplayDate(dashboardDate)}
                  </p>
                </div>

                <div className={`rounded-2xl border p-4 ${cardClass}`}>
                  <p className={`text-xs ${mutedText}`}>Chair Revenue</p>
                  <p className="text-xl sm:text-2xl font-black text-yellow-400 mt-1">
                    R{barberRev}
                  </p>
                  <p className={`text-xs mt-0.5 ${mutedText}`}>Excludes no-shows</p>
                </div>

                <div className={`rounded-2xl border p-4 ${cardClass}`}>
                  <p className={`text-xs ${mutedText}`}>Chair Status</p>
                  <p className="text-base sm:text-lg font-extrabold text-emerald-400 mt-1">
                    {clientCuts.find((c) => c.status === 'Checked In')
                      ? 'Client Checked In'
                      : 'Chair Ready'}
                  </p>
                  <p className={`text-xs mt-0.5 ${mutedText}`}>Real-time sync</p>
                </div>
              </div>
            );
          })()}

          <div className={`rounded-2xl border p-4 sm:p-6 ${cardClass}`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base sm:text-lg font-extrabold">
                Daily Schedule — {formatDisplayDate(dashboardDate)}
              </h2>
              <span className={`text-xs ${mutedText}`}>
                {String(SHOP_CONFIG.openHour).padStart(2, '0')}:00 –{' '}
                {String(SHOP_CONFIG.closeHour).padStart(2, '0')}:00
              </span>
            </div>

            {barberSchedule.length === 0 ? (
              <div className={`py-12 text-center border border-dashed rounded-2xl ${insetClass}`}>
                <Calendar className={`w-8 h-8 mx-auto mb-2 ${mutedText}`} />
                <p className="text-sm font-bold">No items on this chair schedule yet.</p>
                <p className={`text-xs mt-1 ${mutedText}`}>
                  Create a client booking or add a walk-in / break block above.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {barberSchedule.map((item) => {
                  const endTime = minutesToTime(timeToMinutes(item.startTime) + item.duration);
                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all ${
                        item.isBlock
                          ? 'bg-yellow-400/5 border-yellow-400/30'
                          : `${insetClass} hover:border-yellow-400/40`
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`px-3 py-2 rounded-xl border text-center shrink-0 min-w-[84px] ${
                            lightContrast
                              ? 'bg-zinc-950 border-zinc-800 text-yellow-300'
                              : 'bg-zinc-900 border-zinc-800 text-yellow-400'
                          }`}
                        >
                          <div className="text-sm font-black">{item.startTime}</div>
                          <div className="text-[11px] text-zinc-400">to {endTime}</div>
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-extrabold text-base">
                              {item.isBlock ? item.serviceName : item.clientName}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadgeStyle(
                                item.status
                              )}`}
                            >
                              {item.status}
                            </span>
                            {!item.isBlock && (
                              <span className="text-xs font-black text-yellow-400">
                                R{item.price}
                              </span>
                            )}
                          </div>

                          <p className={`text-xs sm:text-sm mt-1 ${subText}`}>
                            {item.isBlock ? (
                              <span className={`inline-flex items-center gap-1.5 ${mutedText}`}>
                                <Coffee className="w-3.5 h-3.5 text-yellow-400" />
                                {item.notes} ({item.duration}m)
                              </span>
                            ) : (
                              <>
                                <span className="font-bold text-yellow-400">
                                  {item.serviceName}
                                </span>{' '}
                                • {item.duration} mins •{' '}
                                <span className={mutedText}>{item.clientPhone}</span>
                              </>
                            )}
                          </p>

                          {!item.isBlock && item.notes && (
                            <p className={`text-xs mt-1 italic ${mutedText}`}>
                              Note: &ldquo;{item.notes}&rdquo;
                            </p>
                          )}
                        </div>
                      </div>

                      {!item.isBlock && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-zinc-800/70">
                          {['Upcoming', 'Checked In', 'Completed', 'No-Show'].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => handleUpdateBookingStatus(item.id, st)}
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                                item.status === st
                                  ? 'bg-yellow-400 text-zinc-950 border-yellow-400 font-black'
                                  : `${insetClass} ${mutedText} hover:text-yellow-400`
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {showBlockModal && (
            <div
              className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setShowBlockModal(false)}
            >
              <form
                onSubmit={handleAddBlockSlot}
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl space-y-4 ${cardClass}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black">Add Walk-in or Block Break</h3>
                  <button
                    type="button"
                    onClick={() => setShowBlockModal(false)}
                    className={`${mutedText} hover:text-yellow-400 font-bold`}
                  >
                    ✕
                  </button>
                </div>

                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${subText}`}>Type</label>
                  <select
                    value={blockForm.type}
                    onChange={(e) => setBlockForm({ ...blockForm, type: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold outline-none focus:border-yellow-400 ${insetClass}`}
                  >
                    <option value="Walk-in Cut">Walk-in Cut (R150)</option>
                    <option value="Lunch / Break">Block Break</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${subText}`}>
                      Start Time
                    </label>
                    <select
                      value={blockForm.startTime}
                      onChange={(e) =>
                        setBlockForm({ ...blockForm, startTime: e.target.value })
                      }
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold outline-none focus:border-yellow-400 ${insetClass}`}
                    >
                      {Array.from({ length: 36 }, (_, idx) => {
                        const mins = SHOP_OPEN_MIN + idx * 15;
                        const tStr = minutesToTime(mins);
                        return (
                          <option key={tStr} value={tStr}>
                            {tStr}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${subText}`}>
                      Duration
                    </label>
                    <select
                      value={blockForm.duration}
                      onChange={(e) =>
                        setBlockForm({ ...blockForm, duration: Number(e.target.value) })
                      }
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold outline-none focus:border-yellow-400 ${insetClass}`}
                    >
                      <option value={15}>15 mins</option>
                      <option value={30}>30 mins</option>
                      <option value={45}>45 mins</option>
                      <option value={60}>60 mins</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${subText}`}>Note</label>
                  <input
                    type="text"
                    value={blockForm.notes}
                    onChange={(e) => setBlockForm({ ...blockForm, notes: e.target.value })}
                    placeholder="Optional note"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-yellow-400 ${insetClass}`}
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowBlockModal(false)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold border ${insetClass}`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`px-5 py-2.5 rounded-xl text-xs ${primaryBtn}`}
                  >
                    Save to Schedule
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      )}

      {/* =====================================================================
          ROLE 3: SHOP OWNER ANALYTICS
         ===================================================================== */}
      {systemRole === 'owner' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-yellow-400">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Live Revenue, Utilization &amp; Booking Ledger</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">Shop Owner Analytics</h1>
            <p className={`text-sm mt-1 ${mutedText}`}>
              Updates automatically whenever a client books, a walk-in is added, or a barber
              changes an appointment status.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className={`rounded-2xl border p-5 ${cardClass}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${mutedText}`}>Today&apos;s Revenue</span>
                <div className="p-2 rounded-lg bg-yellow-400/15 text-yellow-400">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-yellow-400 mt-3">
                R{analytics.todayRevenue}
              </p>
              <p className="text-xs text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                All active bookings: R{analytics.totalRevenueAll}
              </p>
            </div>

            <div className={`rounded-2xl border p-5 ${cardClass}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${mutedText}`}>Bookings Count</span>
                <div className="p-2 rounded-lg bg-yellow-400/15 text-yellow-400">
                  <Calendar className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-black mt-3">{analytics.totalCount}</p>
              <p className={`text-xs mt-1 ${mutedText}`}>
                {analytics.todayCount} scheduled for today
              </p>
            </div>

            <div className={`rounded-2xl border p-5 ${cardClass}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${mutedText}`}>Chair Utilization</span>
                <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
                  <UserCheck className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-black mt-3">{analytics.utilizationRate}%</p>
              <p className={`text-xs mt-1 ${mutedText}`}>Across {BARBERS.length} chairs today</p>
            </div>

            <div className={`rounded-2xl border p-5 ${cardClass}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${mutedText}`}>No-Show Rate</span>
                <div className="p-2 rounded-lg bg-rose-500/15 text-rose-400">
                  <XCircle className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-black mt-3">{analytics.noShowRate}%</p>
              <p className={`text-xs mt-1 ${mutedText}`}>
                {analytics.noShowCount} no-show(s) recorded
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold">Revenue by Barber</h2>
                  <p className={`text-xs ${mutedText}`}>Earnings per barber (excl. no-shows)</p>
                </div>
                <Award className="w-5 h-5 text-yellow-400" />
              </div>

              <div className="space-y-4">
                {analytics.byBarber.map((b) => {
                  const pct =
                    analytics.totalRevenueAll > 0
                      ? Math.round((b.revenue / analytics.totalRevenueAll) * 100)
                      : 0;
                  return (
                    <div key={b.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-7 h-7 rounded-lg bg-gradient-to-br ${b.accent} text-zinc-950 font-black text-xs flex items-center justify-center`}
                          >
                            {b.initials}
                          </span>
                          <div>
                            <span className="font-bold">{b.name}</span>
                            <span className={`text-xs ml-2 ${mutedText}`}>({b.count} cuts)</span>
                          </div>
                        </div>
                        <span className="font-black text-yellow-400">R{b.revenue}</span>
                      </div>
                      <div
                        className={`h-2.5 w-full rounded-full overflow-hidden ${
                          lightContrast ? 'bg-yellow-100' : 'bg-zinc-900'
                        }`}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-500"
                          style={{ width: `${Math.max(pct, 6)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold">Revenue by Service</h2>
                  <p className={`text-xs ${mutedText}`}>Service demand &amp; ZAR yield</p>
                </div>
                <SlidersHorizontal className="w-5 h-5 text-yellow-400" />
              </div>

              <div className="space-y-4">
                {analytics.byService.map((s) => {
                  const pct =
                    analytics.totalRevenueAll > 0
                      ? Math.round((s.revenue / analytics.totalRevenueAll) * 100)
                      : 0;
                  return (
                    <div key={s.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <div>
                          <span className="font-bold">{s.name}</span>
                          <span className={`text-xs ml-2 ${mutedText}`}>
                            ({s.count} booked • R{s.price})
                          </span>
                        </div>
                        <span className="font-black text-yellow-400">R{s.revenue}</span>
                      </div>
                      <div
                        className={`h-2.5 w-full rounded-full overflow-hidden ${
                          lightContrast ? 'bg-yellow-100' : 'bg-zinc-900'
                        }`}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 transition-all duration-500"
                          style={{ width: `${Math.max(pct, 6)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
            <h2 className="text-base sm:text-lg font-extrabold mb-4">Live Booking Ledger</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    className={`border-b text-[11px] font-extrabold uppercase tracking-wider ${mutedText} ${
                      lightContrast ? 'border-zinc-200' : 'border-zinc-800'
                    }`}
                  >
                    <th className="py-3 pr-4">Ref</th>
                    <th className="py-3 pr-4">Client</th>
                    <th className="py-3 pr-4">Service</th>
                    <th className="py-3 pr-4">Barber</th>
                    <th className="py-3 pr-4">Date &amp; Time</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody
                  className={`divide-y text-xs sm:text-sm ${
                    lightContrast ? 'divide-zinc-200' : 'divide-zinc-800/70'
                  }`}
                >
                  {analytics.recentBookings.map((bk) => (
                    <tr key={bk.id}>
                      <td className={`py-3.5 pr-4 font-mono text-xs ${mutedText}`}>{bk.id}</td>
                      <td className="py-3.5 pr-4 font-bold">{bk.clientName}</td>
                      <td className={`py-3.5 pr-4 ${subText}`}>{bk.serviceName}</td>
                      <td className={`py-3.5 pr-4 ${subText}`}>
                        {BARBERS.find((b) => b.id === bk.barberId)?.name}
                      </td>
                      <td className={`py-3.5 pr-4 ${mutedText}`}>
                        {formatDisplayDate(bk.date)} • {bk.startTime}
                      </td>
                      <td className="py-3.5 pr-4 font-black text-yellow-400">R{bk.price}</td>
                      <td className="py-3.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadgeStyle(
                            bk.status
                          )}`}
                        >
                          {bk.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}

      {/* Bottom Diagonal Barber-Pole Accent Strip */}
      <BarberStripeAccent lightMode={lightContrast} />
    </div>
  );
}