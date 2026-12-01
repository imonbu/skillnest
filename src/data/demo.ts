import type { Category, Conversation, Order, Review, Seller, Service, Withdrawal } from '../types'
import { splitPayment } from '../utils/format'

export const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`
export const U_SMALL = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=80`

export const HERO_IMAGE = U('photo-1522202176988-66273c2fd55f')
export const ABOUT_IMAGE = U('photo-1522071820081-009f0129c71c')
export const MISSION_IMAGE = U('photo-1521737604893-d14cc237f11d')

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'Graphic Design', slug: 'graphic-design', description: 'Logos, branding, posters and social creatives.', image: U('photo-1561070791-2526d30994b5'), icon: 'Palette', serviceCount: 48 },
  { id: 'c2', name: 'Video & Animation', slug: 'video-animation', description: 'Editing, motion graphics and short-form video.', image: U('photo-1574717024653-61fd2cf4d44d'), icon: 'Clapperboard', serviceCount: 36 },
  { id: 'c3', name: 'Photography', slug: 'photography', description: 'Portraits, events and product photography.', image: U('photo-1516035069371-29a1b244cc32'), icon: 'Camera', serviceCount: 29 },
  { id: 'c4', name: 'Social Media Management', slug: 'social-media', description: 'Content calendars, posting and growth.', image: U('photo-1611926653458-09294b3142bf'), icon: 'Megaphone', serviceCount: 41 },
  { id: 'c5', name: 'Presentation Design', slug: 'presentation-design', description: 'Pitch decks and academic presentations.', image: U('photo-1552664730-d307ca884978'), icon: 'Presentation', serviceCount: 22 },
  { id: 'c6', name: 'Content Writing', slug: 'content-writing', description: 'Articles, copywriting and academic writing.', image: U('photo-1455390582262-044cdead277a'), icon: 'PenLine', serviceCount: 33 },
  { id: 'c7', name: 'Web Development', slug: 'web-development', description: 'Websites, landing pages and web apps.', image: U('photo-1547658719-da2b51169166'), icon: 'Code2', serviceCount: 39 },
  { id: 'c8', name: 'Programming', slug: 'programming', description: 'Python, Java, C++ and problem solving.', image: U('photo-1461749280684-dccba630e2f6'), icon: 'Terminal', serviceCount: 27 },
  { id: 'c9', name: 'Digital Marketing', slug: 'digital-marketing', description: 'SEO, ads and analytics that grow brands.', image: U('photo-1460925895917-afdab827c52f'), icon: 'TrendingUp', serviceCount: 25 },
  { id: 'c10', name: 'Education & Tutoring', slug: 'education-tutoring', description: 'One-to-one tutoring across subjects.', image: U('photo-1503676260728-1c00da094a0b'), icon: 'GraduationCap', serviceCount: 44 },
]

export const SELLERS: Seller[] = [
  { id: 's1', name: 'Ayesha Rahman', avatar: U_SMALL('photo-1494790108377-be9c29b29330'), university: 'University of Barishal', department: 'Computer Science & Engineering', skills: ['Logo Design', 'Branding', 'Figma'], rating: 4.9, reviewsCount: 87, completedOrders: 132, responseTime: '~1 hr', level: 'Top Rated', verified: true, bio: 'Brand designer helping startups look world-class.', portfolio: [U('photo-1561070791-2526d30994b5'), U('photo-1626785774573-4b799315345d')] },
  { id: 's2', name: 'Tanvir Hasan', avatar: U_SMALL('photo-1507003211169-0a1dd7228f2d'), university: 'University of Barishal', department: 'Mass Communication & Journalism', skills: ['Video Editing', 'Premiere Pro', 'Reels'], rating: 4.8, reviewsCount: 64, completedOrders: 98, responseTime: '~2 hrs', level: 'Level 2', verified: true, bio: 'Video editor for creators and local brands.', portfolio: [U('photo-1574717024653-61fd2cf4d44d'), U('photo-1536240478700-b869070f9279')] },
  { id: 's3', name: 'Nusrat Jahan', avatar: U_SMALL('photo-1534528741775-53994a69daeb'), university: 'University of Barishal', department: 'English', skills: ['Content Writing', 'Copywriting', 'SEO'], rating: 5.0, reviewsCount: 51, completedOrders: 76, responseTime: '~1 hr', level: 'Top Rated', verified: true, bio: 'Writer who turns ideas into clear, compelling copy.', portfolio: [U('photo-1455390582262-044cdead277a')] },
  { id: 's4', name: 'Rafiul Islam', avatar: U_SMALL('photo-1500648767791-00dcc994a43e'), university: 'University of Barishal', department: 'Computer Science & Engineering', skills: ['React', 'Node.js', 'Web Apps'], rating: 4.9, reviewsCount: 73, completedOrders: 110, responseTime: '~45 min', level: 'Top Rated', verified: true, bio: 'Full-stack developer building fast, modern websites.', portfolio: [U('photo-1547658719-da2b51169166'), U('photo-1498050108023-c5249f4df085')] },
  { id: 's5', name: 'Mim Akter', avatar: U_SMALL('photo-1438761681033-6461ffad8d80'), university: 'University of Barishal', department: 'Marketing', skills: ['Social Media', 'Ads', 'Branding'], rating: 4.7, reviewsCount: 42, completedOrders: 61, responseTime: '~3 hrs', level: 'Level 1', verified: true, bio: 'Social media manager growing pages organically.', portfolio: [U('photo-1611926653458-09294b3142bf')] },
  { id: 's6', name: 'Shakib Ahmed', avatar: U_SMALL('photo-1472099645785-5658abf4ff4e'), university: 'University of Barishal', department: 'Mathematics', skills: ['Python', 'Tutoring', 'Data Analysis'], rating: 4.8, reviewsCount: 58, completedOrders: 84, responseTime: '~2 hrs', level: 'Level 2', verified: false, bio: 'Tutor and programmer — maths, Python and more.', portfolio: [U('photo-1461749280684-dccba630e2f6')] },
]

const seller = (id: string) => SELLERS.find((s) => s.id === id) as Seller

function svc(partial: Omit<Service, 'sellerName' | 'sellerAvatar'>): Service {
  const s = seller(partial.sellerId)
  return { ...partial, sellerName: s.name, sellerAvatar: s.avatar }
}

export const SERVICES: Service[] = [
  svc({ id: 'sv1', title: 'I will design a modern logo and complete brand kit', description: 'A memorable logo, colour palette, typography and brand guidelines — delivered as print-ready and social-ready files. Two concepts, unlimited colour revisions, full commercial rights.', category: 'Graphic Design', categorySlug: 'graphic-design', price: 1500, deliveryDays: 3, revisions: 3, image: U('photo-1626785774573-4b799315345d'), sellerId: 's1', rating: 4.9, reviewsCount: 87, ordersCount: 132, featured: true, status: 'approved', createdAt: '2026-11-20T09:00:00Z' }),
  svc({ id: 'sv2', title: 'I will edit your YouTube video or Instagram reel professionally', description: 'Clean cuts, colour grading, captions, sound design and thumbnails. Perfect for creators, coaching centres and small businesses.', category: 'Video & Animation', categorySlug: 'video-animation', price: 1200, deliveryDays: 2, revisions: 2, image: U('photo-1574717024653-61fd2cf4d44d'), sellerId: 's2', rating: 4.8, reviewsCount: 64, ordersCount: 98, featured: true, status: 'approved', createdAt: '2026-11-22T09:00:00Z' }),
  svc({ id: 'sv3', title: 'I will write SEO blog articles that rank on Google', description: 'Well-researched, original 1,000-word articles with keyword optimisation, headings and meta descriptions.', category: 'Content Writing', categorySlug: 'content-writing', price: 800, deliveryDays: 3, revisions: 2, image: U('photo-1455390582262-044cdead277a'), sellerId: 's3', rating: 5.0, reviewsCount: 51, ordersCount: 76, featured: true, status: 'approved', createdAt: '2026-11-18T09:00:00Z' }),
  svc({ id: 'sv4', title: 'I will build a fast, modern business website in React', description: 'Responsive, SEO-friendly website with contact form, WhatsApp integration and one month of free support.', category: 'Web Development', categorySlug: 'web-development', price: 8000, deliveryDays: 7, revisions: 3, image: U('photo-1547658719-da2b51169166'), sellerId: 's4', rating: 4.9, reviewsCount: 73, ordersCount: 110, featured: true, status: 'approved', createdAt: '2026-11-15T09:00:00Z' }),
  svc({ id: 'sv5', title: 'I will manage your Facebook and Instagram for 30 days', description: 'Content calendar, 12 designed posts, captions, hashtags and weekly performance reporting.', category: 'Social Media Management', categorySlug: 'social-media', price: 5000, deliveryDays: 30, revisions: 2, image: U('photo-1611926653458-09294b3142bf'), sellerId: 's5', rating: 4.7, reviewsCount: 42, ordersCount: 61, featured: false, status: 'approved', createdAt: '2026-11-25T09:00:00Z' }),
  svc({ id: 'sv6', title: 'I will tutor you in Python and solve your assignments', description: 'One-to-one online sessions, clear explanations, code walkthroughs and practice problems for beginners.', category: 'Programming', categorySlug: 'programming', price: 600, deliveryDays: 1, revisions: 1, image: U('photo-1461749280684-dccba630e2f6'), sellerId: 's6', rating: 4.8, reviewsCount: 58, ordersCount: 84, featured: false, status: 'approved', createdAt: '2026-11-26T09:00:00Z' }),
  svc({ id: 'sv7', title: 'I will shoot professional product photos for your shop', description: 'Clean, bright product photography with editing and background removal — ready for Facebook and Daraz listings.', category: 'Photography', categorySlug: 'photography', price: 2000, deliveryDays: 4, revisions: 2, image: U('photo-1516035069371-29a1b244cc32'), sellerId: 's2', rating: 4.8, reviewsCount: 31, ordersCount: 45, featured: false, status: 'approved', createdAt: '2026-11-21T09:00:00Z' }),
  svc({ id: 'sv8', title: 'I will design a winning pitch deck or class presentation', description: 'Modern slides with consistent design, charts and speaker notes. Delivered in PowerPoint and PDF.', category: 'Presentation Design', categorySlug: 'presentation-design', price: 1000, deliveryDays: 2, revisions: 3, image: U('photo-1552664730-d307ca884978'), sellerId: 's1', rating: 4.9, reviewsCount: 39, ordersCount: 52, featured: false, status: 'approved', createdAt: '2026-11-24T09:00:00Z' }),
  svc({ id: 'sv9', title: 'I will run your Facebook ads and grow your sales', description: 'Audience research, ad creative direction, campaign setup and weekly optimisation reports.', category: 'Digital Marketing', categorySlug: 'digital-marketing', price: 4000, deliveryDays: 14, revisions: 2, image: U('photo-1460925895917-afdab827c52f'), sellerId: 's5', rating: 4.7, reviewsCount: 28, ordersCount: 40, featured: false, status: 'approved', createdAt: '2026-11-19T09:00:00Z' }),
  svc({ id: 'sv10', title: 'I will tutor HSC English and ICT one-to-one online', description: 'Structured lessons, notes, past-paper practice and exam strategies for HSC students in Barishal and beyond.', category: 'Education & Tutoring', categorySlug: 'education-tutoring', price: 500, deliveryDays: 1, revisions: 1, image: U('photo-1503676260728-1c00da094a0b'), sellerId: 's3', rating: 5.0, reviewsCount: 44, ordersCount: 69, featured: false, status: 'approved', createdAt: '2026-11-27T09:00:00Z' }),
  svc({ id: 'sv11', title: 'I will create a motion-graphics intro for your channel', description: 'A 10-second animated intro with your logo, music and brand colours — plus a matching outro.', category: 'Video & Animation', categorySlug: 'video-animation', price: 2500, deliveryDays: 5, revisions: 2, image: U('photo-1536240478700-b869070f9279'), sellerId: 's2', rating: 4.8, reviewsCount: 19, ordersCount: 27, featured: false, status: 'pending', createdAt: '2026-11-30T09:00:00Z' }),
  svc({ id: 'sv12', title: 'I will build a landing page that converts visitors into customers', description: 'Conversion-focused landing page with clear copy structure, lead form and analytics setup.', category: 'Web Development', categorySlug: 'web-development', price: 4500, deliveryDays: 5, revisions: 2, image: U('photo-1498050108023-c5249f4df085'), sellerId: 's4', rating: 4.9, reviewsCount: 36, ordersCount: 58, featured: true, status: 'approved', createdAt: '2026-11-17T09:00:00Z' }),
]

function order(partial: Omit<Order, 'commission' | 'sellerEarnings'>): Order {
  const { commission, sellerEarnings } = splitPayment(partial.amount)
  return { ...partial, commission, sellerEarnings }
}

export const ORDERS: Order[] = [
  order({ id: 'o1', ref: 'SN-1042', serviceId: 'sv1', serviceTitle: 'I will design a modern logo and complete brand kit', serviceImage: SERVICES[0].image, buyerId: 'b1', buyerName: 'Karim Uddin', sellerId: 's1', sellerName: 'Ayesha Rahman', amount: 1500, status: 'In Progress', requirements: 'Logo for a Barishal-based tea brand. Green and gold, modern and minimal.', deliveryDays: 3, createdAt: '2026-11-29T08:00:00Z', history: [{ at: '2026-11-29T08:00:00Z', label: 'Order placed — payment confirmed (demo)', by: 'Karim Uddin' }, { at: '2026-11-29T10:30:00Z', label: 'Order accepted by seller', by: 'Ayesha Rahman' }] }),
  order({ id: 'o2', ref: 'SN-1041', serviceId: 'sv4', serviceTitle: 'I will build a fast, modern business website in React', serviceImage: SERVICES[3].image, buyerId: 'b2', buyerName: 'Fatema Begum', sellerId: 's4', sellerName: 'Rafiul Islam', amount: 8000, status: 'Work Submitted', requirements: 'Website for a boutique in Barishal — 5 pages, product gallery, WhatsApp button.', deliveryDays: 7, createdAt: '2026-11-24T08:00:00Z', history: [{ at: '2026-11-24T08:00:00Z', label: 'Order placed — payment confirmed (demo)', by: 'Fatema Begum' }, { at: '2026-11-28T15:00:00Z', label: 'Work submitted for review', by: 'Rafiul Islam' }] }),
  order({ id: 'o3', ref: 'SN-1040', serviceId: 'sv3', serviceTitle: 'I will write SEO blog articles that rank on Google', serviceImage: SERVICES[2].image, buyerId: 'b1', buyerName: 'Karim Uddin', sellerId: 's3', sellerName: 'Nusrat Jahan', amount: 800, status: 'Completed', requirements: 'Two articles about eco-tourism in Barishal, 1,000 words each.', deliveryDays: 3, createdAt: '2026-11-18T08:00:00Z', history: [{ at: '2026-11-18T08:00:00Z', label: 'Order placed', by: 'Karim Uddin' }, { at: '2026-11-21T09:00:00Z', label: 'Order completed and approved', by: 'Karim Uddin' }] }),
  order({ id: 'o4', ref: 'SN-1039', serviceId: 'sv2', serviceTitle: 'I will edit your YouTube video or Instagram reel professionally', serviceImage: SERVICES[1].image, buyerId: 'b3', buyerName: 'Sakib Rahman', sellerId: 's2', sellerName: 'Tanvir Hasan', amount: 1200, status: 'Pending Payment', requirements: 'Edit a 10-minute vlog from Kuakata beach trip.', deliveryDays: 2, createdAt: '2026-12-01T08:00:00Z', history: [{ at: '2026-12-01T08:00:00Z', label: 'Order placed — awaiting payment (demo)', by: 'Sakib Rahman' }] }),
  order({ id: 'o5', ref: 'SN-1038', serviceId: 'sv6', serviceTitle: 'I will tutor you in Python and solve your assignments', serviceImage: SERVICES[5].image, buyerId: 'b2', buyerName: 'Fatema Begum', sellerId: 's6', sellerName: 'Shakib Ahmed', amount: 600, status: 'Revision Requested', requirements: 'Python loops and functions — 2 sessions this week.', deliveryDays: 1, createdAt: '2026-11-26T08:00:00Z', history: [{ at: '2026-11-26T08:00:00Z', label: 'Order placed', by: 'Fatema Begum' }, { at: '2026-11-27T11:00:00Z', label: 'Revision requested by buyer', by: 'Fatema Begum' }] }),
]

export const REVIEWS: Review[] = [
  { id: 'r1', serviceId: 'sv1', serviceTitle: 'Logo and brand kit', buyerName: 'Karim Uddin', buyerAvatar: U_SMALL('photo-1507003211169-0a1dd7228f2d'), rating: 5, comment: 'Outstanding work — the logo looks like it came from a Dhaka agency. Fast delivery too.', createdAt: '2026-11-22T09:00:00Z' },
  { id: 'r2', serviceId: 'sv4', serviceTitle: 'Business website in React', buyerName: 'Fatema Begum', buyerAvatar: U_SMALL('photo-1494790108377-be9c29b29330'), rating: 5, comment: 'My boutique finally has a website I am proud to share. Communication was excellent throughout.', createdAt: '2026-11-29T09:00:00Z' },
  { id: 'r3', serviceId: 'sv3', serviceTitle: 'SEO blog articles', buyerName: 'Karim Uddin', buyerAvatar: U_SMALL('photo-1507003211169-0a1dd7228f2d'), rating: 5, comment: 'Well researched and properly optimised. Our blog traffic is already growing.', createdAt: '2026-11-21T09:00:00Z' },
  { id: 'r4', serviceId: 'sv2', serviceTitle: 'YouTube video editing', buyerName: 'Sakib Rahman', buyerAvatar: U_SMALL('photo-1472099645785-5658abf4ff4e'), rating: 4, comment: 'Great editing and quick turnaround. Would order again.', createdAt: '2026-11-25T09:00:00Z' },
]

export const TESTIMONIALS = [
  { name: 'Karim Uddin', role: 'Owner, Barishal Tea House', avatar: U_SMALL('photo-1507003211169-0a1dd7228f2d'), text: 'I hired a designer from the University of Barishal through SkillNest. The quality was agency-level at a price a small business can afford.' },
  { name: 'Fatema Begum', role: 'Boutique Owner, Barishal', avatar: U_SMALL('photo-1494790108377-be9c29b29330'), text: 'Ordering was simple, the seller communicated every day, and my website was delivered before the deadline.' },
  { name: 'Sakib Rahman', role: 'Content Creator', avatar: U_SMALL('photo-1472099645785-5658abf4ff4e'), text: 'As a creator I need fast, reliable editors. SkillNest gave me a go-to editor I can trust with every video.' },
]

export const WITHDRAWALS: Withdrawal[] = [
  { id: 'w1', sellerId: 's1', sellerName: 'Ayesha Rahman', amount: 5400, method: 'bKash', account: '01XXX-XXXXXX (demo)', status: 'Paid', createdAt: '2026-11-25T09:00:00Z' },
  { id: 'w2', sellerId: 's4', sellerName: 'Rafiul Islam', amount: 7200, method: 'Nagad', account: '01XXX-XXXXXX (demo)', status: 'Pending', createdAt: '2026-12-01T09:00:00Z' },
]

export const CONVERSATIONS: Conversation[] = [
  { id: 'm1', withName: 'Ayesha Rahman', withAvatar: SELLERS[0].avatar, orderRef: 'SN-1042', lastMessage: 'First logo concept is ready — I will share it tonight.', lastAt: '2026-12-01T14:20:00Z', unread: 1, messages: [{ from: 'them', text: 'Hi! Thanks for the order. I will start with two concepts.', at: '2026-11-29T10:30:00Z' }, { from: 'me', text: 'Great — please keep the green and gold palette.', at: '2026-11-29T11:00:00Z' }, { from: 'them', text: 'First logo concept is ready — I will share it tonight.', at: '2026-12-01T14:20:00Z' }] },
  { id: 'm2', withName: 'Rafiul Islam', withAvatar: SELLERS[3].avatar, orderRef: 'SN-1041', lastMessage: 'Website is submitted — please review the homepage.', lastAt: '2026-11-28T15:00:00Z', unread: 0, messages: [{ from: 'them', text: 'Website is submitted — please review the homepage.', at: '2026-11-28T15:00:00Z' }] },
]

export const PLATFORM_STATS = { sellers: 248, services: 512, completedOrders: 1240, happyCustomers: 980 }

export const DEFAULT_SETTINGS = { commissionRate: 0.1, featuredPrice: 500, featuredDurationDays: 7, premiumPrice: 999, currency: 'BDT' }
