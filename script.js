// ============================================================
// CONFIGURATION SUPABASE
// ============================================================
const SUPABASE_URL = "https://tycebwzgsujiazgopkri.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR5Y2Vid3pnc3VqaWF6Z29wa3JpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzODg2NTMsImV4cCI6MjA5Nzk2NDY1M30.7x1rouTbMJE2WcY008vRnqGuAWq3yM_eZCS4Q8_3TrQ";

// Supabase is a data service, not a prerequisite for registering the login buttons.
// If its CDN is temporarily unavailable, keep the app bundle alive and retry lazily
// when a data operation is actually requested.
let betixSupabaseClient = null;
function getBetixSupabaseClient() {
    if (betixSupabaseClient) return betixSupabaseClient;
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
        throw new Error('Supabase SDK is not available yet. Please retry the data operation.');
    }
    betixSupabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
        db: { schema: 'public' },
        fetch: (url, options) => {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 30000);
            return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timeoutId));
        }
    });
    return betixSupabaseClient;
}
const supabaseClient = new Proxy(Object.create(null), {
    get(_target, property) {
        const client = getBetixSupabaseClient();
        const value = client[property];
        return typeof value === 'function' ? value.bind(client) : value;
    }
});

// ============================================================
// LISTES ET TRADUCTIONS (complètes)
// ============================================================
const countriesList = [
    'All', 'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda',
    'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain',
    'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan', 'Bolivia',
    'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso',
    'Burundi', 'Cabo Verde', 'Cambodia', 'Cameroon', 'Canada', 'Central African Republic',
    'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo (Congo-Brazzaville)',
    'Congo (DRC)', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czechia', 'Denmark',
    'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador',
    'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland',
    'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada',
    'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary',
    'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy',
    'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Korea (North)',
    'Korea (South)', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho',
    'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar',
    'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania',
    'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro',
    'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands',
    'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Macedonia', 'Norway', 'Oman',
    'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru',
    'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda',
    'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa',
    'San Marino', 'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia',
    'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands',
    'Somalia', 'South Africa', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname',
    'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand',
    'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey',
    'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates',
    'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City',
    'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
];

const countryFlags = {
    'All': '',
    'Afghanistan': '🇦🇫', 'Albania': '🇦🇱', 'Algeria': '🇩🇿', 'Andorra': '🇦🇩',
    'Angola': '🇦🇴', 'Antigua and Barbuda': '🇦🇬', 'Argentina': '🇦🇷',
    'Armenia': '🇦🇲', 'Australia': '🇦🇺', 'Austria': '🇦🇹', 'Azerbaijan': '🇦🇿',
    'Bahamas': '🇧🇸', 'Bahrain': '🇧🇭', 'Bangladesh': '🇧🇩', 'Barbados': '🇧🇧',
    'Belarus': '🇧🇾', 'Belgium': '🇧🇪', 'Belize': '🇧🇿', 'Benin': '🇧🇯',
    'Bhutan': '🇧🇹', 'Bolivia': '🇧🇴', 'Bosnia and Herzegovina': '🇧🇦',
    'Botswana': '🇧🇼', 'Brazil': '🇧🇷', 'Brunei': '🇧🇳', 'Bulgaria': '🇧🇬',
    'Burkina Faso': '🇧🇫', 'Burundi': '🇧🇮', 'Cabo Verde': '🇨🇻',
    'Cambodia': '🇰🇭', 'Cameroon': '🇨🇲', 'Canada': '🇨🇦',
    'Central African Republic': '🇨🇫', 'Chad': '🇹🇩', 'Chile': '🇨🇱',
    'China': '🇨🇳', 'Colombia': '🇨🇴', 'Comoros': '🇰🇲',
    'Congo (Congo-Brazzaville)': '🇨🇬', 'Congo (DRC)': '🇨🇩',
    'Costa Rica': '🇨🇷', 'Croatia': '🇭🇷', 'Cuba': '🇨🇺', 'Cyprus': '🇨🇾',
    'Czechia': '🇨🇿', 'Denmark': '🇩🇰', 'Djibouti': '🇩🇯', 'Dominica': '🇩🇲',
    'Dominican Republic': '🇩🇴', 'Ecuador': '🇪🇨', 'Egypt': '🇪🇬',
    'El Salvador': '🇸🇻', 'Equatorial Guinea': '🇬🇶', 'Eritrea': '🇪🇷',
    'Estonia': '🇪🇪', 'Eswatini': '🇸🇿', 'Ethiopia': '🇪🇹', 'Fiji': '🇫🇯',
    'Finland': '🇫🇮', 'France': '🇫🇷', 'Gabon': '🇬🇦', 'Gambia': '🇬🇲',
    'Georgia': '🇬🇪', 'Germany': '🇩🇪', 'Ghana': '🇬🇭', 'Greece': '🇬🇷',
    'Grenada': '🇬🇩', 'Guatemala': '🇬🇹', 'Guinea': '🇬🇳',
    'Guinea-Bissau': '🇬🇼', 'Guyana': '🇬🇾', 'Haiti': '🇭🇹',
    'Honduras': '🇭🇳', 'Hungary': '🇭🇺', 'Iceland': '🇮🇸', 'India': '🇮🇳',
    'Indonesia': '🇮🇩', 'Iran': '🇮🇷', 'Iraq': '🇮🇶', 'Ireland': '🇮🇪',
    'Israel': '🇮🇱', 'Italy': '🇮🇹', 'Jamaica': '🇯🇲', 'Japan': '🇯🇵',
    'Jordan': '🇯🇴', 'Kazakhstan': '🇰🇿', 'Kenya': '🇰🇪', 'Kiribati': '🇰🇮',
    'Korea (North)': '🇰🇵', 'Korea (South)': '🇰🇷', 'Kuwait': '🇰🇼',
    'Kyrgyzstan': '🇰🇬', 'Laos': '🇱🇦', 'Latvia': '🇱🇻', 'Lebanon': '🇱🇧',
    'Lesotho': '🇱🇸', 'Liberia': '🇱🇷', 'Libya': '🇱🇾', 'Liechtenstein': '🇱🇮',
    'Lithuania': '🇱🇹', 'Luxembourg': '🇱🇺', 'Madagascar': '🇲🇬',
    'Malawi': '🇲🇼', 'Malaysia': '🇲🇾', 'Maldives': '🇲🇻', 'Mali': '🇲🇱',
    'Malta': '🇲🇹', 'Marshall Islands': '🇲🇭', 'Mauritania': '🇲🇷',
    'Mauritius': '🇲🇺', 'Mexico': '🇲🇽', 'Micronesia': '🇫🇲',
    'Moldova': '🇲🇩', 'Monaco': '🇲🇨', 'Mongolia': '🇲🇳',
    'Montenegro': '🇲🇪', 'Morocco': '🇲🇦', 'Mozambique': '🇲🇿',
    'Myanmar': '🇲🇲', 'Namibia': '🇳🇦', 'Nauru': '🇳🇷', 'Nepal': '🇳🇵',
    'Netherlands': '🇳🇱', 'New Zealand': '🇳🇿', 'Nicaragua': '🇳🇮',
    'Niger': '🇳🇪', 'Nigeria': '🇳🇬', 'North Macedonia': '🇲🇰',
    'Norway': '🇳🇴', 'Oman': '🇴🇲', 'Pakistan': '🇵🇰', 'Palau': '🇵🇼',
    'Palestine': '🇵🇸', 'Panama': '🇵🇦', 'Papua New Guinea': '🇵🇬',
    'Paraguay': '🇵🇾', 'Peru': '🇵🇪', 'Philippines': '🇵🇭', 'Poland': '🇵🇱',
    'Portugal': '🇵🇹', 'Qatar': '🇶🇦', 'Romania': '🇷🇴', 'Russia': '🇷🇺',
    'Rwanda': '🇷🇼', 'Saint Kitts and Nevis': '🇰🇳', 'Saint Lucia': '🇱🇨',
    'Saint Vincent and the Grenadines': '🇻🇨', 'Samoa': '🇼🇸',
    'San Marino': '🇸🇲', 'Sao Tome and Principe': '🇸🇹',
    'Saudi Arabia': '🇸🇦', 'Senegal': '🇸🇳', 'Serbia': '🇷🇸',
    'Seychelles': '🇸🇨', 'Sierra Leone': '🇸🇱', 'Singapore': '🇸🇬',
    'Slovakia': '🇸🇰', 'Slovenia': '🇸🇮', 'Solomon Islands': '🇸🇧',
    'Somalia': '🇸🇴', 'South Africa': '🇿🇦', 'South Sudan': '🇸🇸',
    'Spain': '🇪🇸', 'Sri Lanka': '🇱🇰', 'Sudan': '🇸🇩', 'Suriname': '🇸🇷',
    'Sweden': '🇸🇪', 'Switzerland': '🇨🇭', 'Syria': '🇸🇾', 'Taiwan': '🇹🇼',
    'Tajikistan': '🇹🇯', 'Tanzania': '🇹🇿', 'Thailand': '🇹🇭',
    'Timor-Leste': '🇹🇱', 'Togo': '🇹🇬', 'Tonga': '🇹🇴',
    'Trinidad and Tobago': '🇹🇹', 'Tunisia': '🇹🇳', 'Turkey': '🇹🇷',
    'Turkmenistan': '🇹🇲', 'Tuvalu': '🇹🇻', 'Uganda': '🇺🇬',
    'Ukraine': '🇺🇦', 'United Arab Emirates': '🇦🇪',
    'United Kingdom': '🇬🇧', 'United States': '🇺🇸', 'Uruguay': '🇺🇾',
    'Uzbekistan': '🇺🇿', 'Vanuatu': '🇻🇺', 'Vatican City': '🇻🇦',
    'Venezuela': '🇻🇪', 'Vietnam': '🇻🇳', 'Yemen': '🇾🇪', 'Zambia': '🇿🇲',
    'Zimbabwe': '🇿🇼'
};

// ============================================================
// TRADUCTIONS (raccourci pour la lisibilité)
// ============================================================
const translations = {
    en: {
        appName: 'Betix', publishShort: 'Publish', demoEvent: 'Demo Event', followOrganizer: 'Follow organizer', followingOrganizer: 'Following', organizerBookings: 'Your bookings with this organizer', followLogin: 'Connect your Pi account to follow organizers', followSaved: 'Organizer followed', followRemoved: 'Organizer unfollowed', followingPage: 'Following', noFollowedEvents: 'No upcoming events from organizers you follow yet.', scanReady: 'Start the camera and scan the QR code on the ticket.', scanStarting: 'Starting camera…', scanVerifying: 'Verifying ticket…', scanValid: 'Ticket valid — admission approved', scanDuplicate: 'Ticket already used — admission denied', scanInvalid: 'Invalid ticket — admission denied', scanExpired: 'Ticket expired or event ended — admission denied', scanUnauthorized: 'You are not authorized to validate tickets for this event.', scanNotFound: 'Ticket not found', scanCameraError: 'Unable to start the camera. Check browser permissions or enter the ticket code manually.', home: 'Home', myEvents: 'My Events', profile: 'Profile', settings: 'Settings',
        myTickets: 'My Tickets', ticketHistory: 'Ticket History', faq: 'FAQ', administration: 'Administration',
        followUs: 'Follow us', notifications: 'Notifications', noNotifications: 'No notifications',
        connectPi: 'Connect Pi', disconnect: 'Disconnect', chooseLanguage: 'Choose Language:',
        selectLanguage: 'Select language', guest: 'Guest', notConnected: 'Not connected',
        connecting: 'Connecting...', welcome: 'Welcome', memberSince: 'Member since',
        ratings: 'ratings', points: 'points', myEventsCount: 'My Events', myTicketsCount: 'My Tickets',
        history: 'History', rated: 'Rated', viewAll: 'View all', createEvent: 'Create Event',
        searchEvent: 'Search event...', chooseCountry: 'Choose Country:',
        upcomingEvents: 'Upcoming Events', joinCommunity: 'Join the community and live unique experiences',
        noEvents: 'No events found', buyTicket: 'Buy Ticket', ticketsAvailable: 'tickets available',
        back: 'Back', title: 'Title', category: 'Category', country: 'Country', dateTime: 'Date & Time',
        duration: 'Duration', location: 'Location', description: 'Description', conditions: 'Conditions',
        totalSeats: 'Total Seats', ticketTypes: 'Ticket Types',
        enableAtLeastOne: 'Enable at least one ticket type and set its price',
        standard: 'Standard', price: 'Price', active: 'Active', inactive: 'Inactive',
        photos: 'Photos', imagesRequired: '1 image required', dropImage: 'Drop your image here',
        orClick: 'or click to browse', compressed: 'Compressed',
        imagesAutoCompressed: 'Images automatically compressed to WebP format for better performance',
        publishEvent: 'Publish Event', confirmPublication: 'Confirm Publication',
        reviewInfo: 'Please review all information before publishing your event',
        cancel: 'Cancel', publishing: 'Publishing...',
        eventPublished: 'Event has been successfully published!',
        editEvent: 'Edit Event', modifyFields: 'Modify the fields below to update your event',
        saveChanges: 'Save Changes', chooseQuantity: 'Choose quantity',
        maximumTickets: 'Maximum tickets available', total: 'Total',
        confirmPurchase: 'Confirm purchase', purchaseSuccessful: 'Purchase successful!',
        ticketsAdded: 'ticket(s) added successfully.', event: 'Event', type: 'Type',
        quantity: 'Quantity', code: 'Code', ok: 'OK',
        pendingPaymentFound: 'Pending Payment Found',
        pendingPaymentMessage: 'You already have a pending payment on this app. You can either cancel the pending payment and try again, or wait for it to complete.',
        ignore: 'Ignore', cancelAndRetry: 'Cancel & Retry',
        paymentError: 'Payment error',
        pendingPaymentError: 'A pending payment was found. Please complete or cancel the previous payment in your Pi wallet, then try again.',
        paymentCancelled: 'Payment cancelled',
        noSeatsAvailable: 'No seats available for this event',
        pleaseConnect: 'Please connect your Pi account first',
        authenticationFailed: 'Authentication failed. Please try again.',
        connectionError: 'Connection error',
        sessionExpired: 'Session expired due to inactivity. Please reconnect.',
        disconnected: 'You are disconnected',
        eventNotFound: 'Event not found', ticketNotFound: 'Ticket not found',
        downloadTicket: 'Download ticket', ticketDownloaded: 'Ticket downloaded',
        markUsed: 'Mark as used',
        markUsedConfirm: 'Mark this ticket as used? This action cannot be undone.',
        ticketMarkedUsed: 'Ticket marked as used successfully!',
        noActiveTickets: 'No active tickets', noTicketHistory: 'No ticket history',
        clearData: 'Clear my data', clearDataConfirm: 'Delete all your data?',
        darkMode: 'Dark mode', all: 'All', concert: 'Concert', sport: 'Sport',
        conference: 'Conference', training: 'Training', cinema: 'Cinema',
        festival: 'Festival', theatre: 'Theatre', dance: 'Dance',
        exhibition: 'Exhibition', gala: 'Gala', seminar: 'Seminar',
        formation: 'Formation', fullDescription: 'Full description',
        information: 'Information', organizer: 'Organizer', createdOn: 'Created on',
        seatsLeft: 'Seats left', rating: 'Rating', notYetRated: 'Not yet rated',
        noReviews: 'No reviews yet', noConditions: 'No conditions specified',
        by: 'By', new: 'New', soldOut: 'Sold Out', ended: 'Ended',
        tickets: 'tickets', views: 'views',
        footerTitleInfo: 'Info', footerTitleBetix: 'Betix', footerTitlePartners: 'Partners',
        footerTermsSale: 'Terms of sale', footerTermsUse: 'Terms of use',
        footerPrivacy: 'Privacy policy', footerAccessibility: 'Accessibility statement',
        footerPrivacyChoices: 'Privacy choices', footerFanGuide: 'Fan ticket guide',
        footerLegal: 'Legal notices', footerCookies: 'Cookie preferences',
        footerAbout: 'About us', footerContact: 'Contact us', footerFeedback: 'Your feedback',
        footerHelp: 'Help', footerJoinCommunity: 'Join the Betix community',
        footerPiNetwork: 'Pi Network', footerSecure: 'Secure',
        footerRights: 'All rights reserved.',
        footerBuiltOn: 'Built on Pi Network | Secured by Blockchain',
        footerSlogan: 'The first decentralized ticketing platform on Pi Network',
        footerDesc: 'Secure platform to buy and sell event tickets with Pi payment.',
        eventDate: 'Event Date', eventTime: 'Event Time', locationLabel: 'Location', countryLabel: 'Country',
        ticketsSold: 'Tickets Sold', required: 'required', reviews: 'reviews', close: 'Close',
        connecting: 'Connecting...', pleaseWait: 'Please wait...', 
        demoMode: 'Pi Browser not detected. Use demo mode?',
        demoConnected: 'Pi account connected (demo mode)! Welcome Demo User',
        piConnected: 'Pi account connected! Welcome ',
        adminActivated: 'Admin activated',
        adminDenied: 'Access denied. Please authenticate via 5 clicks on the logo.',
        adminSessionEnded: 'Admin session ended',
        passwordChanged: 'Password changed successfully!',
        settingsSaved: 'Settings saved successfully!',
        errorSavingSettings: 'Error saving settings.',
        noUsers: 'No users found.',
        noEventsAdmin: 'No events created',
        noLogs: 'No logs available',
        logsCleared: 'Logs cleared',
        slideSaved: 'Slide saved successfully!',
        slideDeleted: 'Slide deleted',
        eventDeleted: 'Event deleted',
        allEventsDeleted: 'All events have been deleted',
        uploadError: 'Error uploading image',
        imageTooLarge: 'Image too large (max 5MB)',
        selectImage: 'Please select an image',
        passwordMin: 'Password must be at least 6 characters',
        passwordsDontMatch: 'Passwords do not match',
        refreshData: 'Refresh Data',
        syncing: 'Syncing...',
        syncSuccess: 'Synchronized!',
        syncError: 'Sync Error',
        ready: 'Ready',
        loading: 'Loading...',
        sessionActive: 'Session active',
        logout: 'Logout',
        changePassword: 'Change Password',
        currentPassword: 'Current password',
        lastLogin: 'Last login',
        loginCount: 'Login count',
        saveProfile: 'Save Profile',
        editProfile: 'Edit',
        verify: 'Verify',
        verified: 'Verified',
        firstName: 'First Name',
        lastName: 'Last Name',
        address: 'Address',
        email: 'Email',
        phone: 'Phone Number',
        countrySelect: 'Select your country',
        reviewYourInfo: 'Review Your Information',
        confirmSave: 'Confirm & Save',
        saving: 'Saving your information...',
        profileUpdated: 'Profile Updated Successfully!',
        profileUpdatedMsg: 'Your information has been saved and is now up to date.',
        pleaseCompleteProfile: 'Please complete your profile (email and phone) for a better experience.',
        incompleteProfile: 'Incomplete profile',
        transactionProcessed: 'Transaction processed',
        transactionProcessedMsg: 'This transaction has already been processed.<br>Your tickets are available in "My Tickets".',
        accountDebited: 'Your account will be debited in ',
        seconds: ' second(s).',
        eventEnded: 'Event ended',
        eventEndedMsg: 'This event has already taken place and is no longer available for booking.',
        viewUpcoming: 'View upcoming events',
        purchaseConfirmed: 'Purchase confirmed!',
        purchaseCongrats: 'Congratulations! Your purchase was successful.',
        ticketAvailable: 'Your ticket is available in your personal space. You will also receive a confirmation email.',
        backHome: 'Back to Home',
        viewMyTicket: 'View My Ticket',
        adminTitle: 'Administration',
        adminSubtitle: 'Manage your Betix platform',
        adminEvents: 'Events',
        adminTickets: 'Tickets',
        adminUsers: 'Users',
        adminSlides: 'Carousel',
        adminLogs: 'Logs',
        adminSettings: 'Settings'
    ,
        menu: "Menu",
        scanTicket: "Scan Ticket",
        heroTitle: "The first ticketing platform powered by Pi Network",
        connected: "Connected",
        publish: "Publish",
        follow: "Follow",
        followers: "Followers",
        following: "Following",
        myPublications: "My publications",
        publishedEvents: "Published events",
        paymentSuccess: "Payment successful!",
        paymentPending: "Payment pending",
        paymentConfirmed: "Payment confirmed",
        tryAgain: "Please try again.",
        dashboard: "Dashboard",
        users: "Users",
        activeUsers: "Active users",
        revenue: "Revenue",
        save: "Save",

        reportProfile: 'Report profile',
        viewProfile: 'View profile',
        reportProfilePrompt: 'Why are you reporting this profile?',
        reportProfileSubmitted: 'Your report has been submitted.',
        reportProfileFailed: 'Unable to submit the report. Please try again later.',
        reportReasonOther: 'Other',
        reportReasonSpam: 'Spam or misleading profile',
        reportReasonAbuse: 'Harassment or inappropriate content',
        events: 'Events',
        noPublishedEvents: 'No events published yet.',
        betixMember: 'Betix member',
        profileNotFound: 'Profile not found.',
        profileLoadError: 'Unable to load profile.',
        profileActions: 'Profile options',
        demoEvent: 'Demo Event',
    },
    fr: {
        appName: 'Betix', publishShort: 'Publier', demoEvent: 'Événement de démonstration', followOrganizer: 'Suivre l’organisateur', followingOrganizer: 'Abonné', organizerBookings: 'Vos réservations auprès de cet organisateur', followLogin: 'Connectez votre compte Pi pour suivre les organisateurs', followSaved: 'Organisateur suivi', followRemoved: 'Vous ne suivez plus cet organisateur', followingPage: 'Abonnements', noFollowedEvents: 'Aucun événement à venir des organisateurs que vous suivez.', scanReady: 'Démarrez la caméra et scannez le QR code du ticket.', scanStarting: 'Démarrage de la caméra…', scanVerifying: 'Vérification du ticket…', scanValid: 'Ticket valide — accès autorisé', scanDuplicate: 'Ticket déjà utilisé — accès refusé', scanInvalid: 'Ticket invalide — accès refusé', scanExpired: 'Ticket expiré ou événement terminé — accès refusé', scanUnauthorized: 'Vous n’êtes pas autorisé à valider les tickets de cet événement.', scanNotFound: 'Ticket introuvable', scanCameraError: 'Impossible de démarrer la caméra. Vérifiez les autorisations ou saisissez le code manuellement.', home: 'Accueil', myEvents: 'Mes Événements', profile: 'Profil',
        settings: 'Paramètres', myTickets: 'Mes Tickets', ticketHistory: 'Historique des Tickets',
        faq: 'FAQ', administration: 'Administration', followUs: 'Suivez-nous',
        notifications: 'Notifications', noNotifications: 'Aucune notification',
        connectPi: 'Connecter Pi', disconnect: 'Déconnecter',
        chooseLanguage: 'Choisir la langue :', selectLanguage: 'Sélectionner la langue',
        guest: 'Invité', notConnected: 'Non connecté', connecting: 'Connexion...',
        welcome: 'Bienvenue', memberSince: 'Membre depuis', ratings: 'avis',
        points: 'points', myEventsCount: 'Mes Événements', myTicketsCount: 'Mes Tickets',
        history: 'Historique', rated: 'Évalués', viewAll: 'Voir tout',
        createEvent: 'Créer un Événement', searchEvent: 'Rechercher un événement...',
        chooseCountry: 'Choisir le pays :', upcomingEvents: 'Événements à Venir',
        joinCommunity: 'Rejoignez la communauté et vivez des expériences uniques',
        noEvents: 'Aucun événement trouvé', buyTicket: 'Acheter un Ticket',
        ticketsAvailable: 'tickets disponibles', back: 'Retour',
        title: 'Titre', category: 'Catégorie', country: 'Pays',
        dateTime: 'Date et Heure', duration: 'Durée', location: 'Lieu',
        description: 'Description', conditions: 'Conditions', totalSeats: 'Places Totales',
        ticketTypes: 'Types de Billets',
        enableAtLeastOne: 'Activez au moins un type de billet et définissez son prix',
        standard: 'Standard', price: 'Prix', active: 'Actif', inactive: 'Inactif',
        photos: 'Photos', imagesRequired: '1 image requise',
        dropImage: 'Déposez votre image ici', orClick: 'ou cliquez pour parcourir',
        compressed: 'Compressée',
        imagesAutoCompressed: 'Images automatiquement compressées au format WebP pour de meilleures performances',
        publishEvent: 'Publier l\'Événement', confirmPublication: 'Confirmer la Publication',
        reviewInfo: 'Veuillez vérifier toutes les informations avant de publier votre événement',
        cancel: 'Annuler', publishing: 'Publication...',
        eventPublished: 'L\'événement a été publié avec succès !',
        editEvent: 'Modifier l\'Événement',
        modifyFields: 'Modifiez les champs ci-dessous pour mettre à jour votre événement',
        saveChanges: 'Enregistrer les Modifications',
        chooseQuantity: 'Choisir la quantité', maximumTickets: 'Maximum de tickets disponibles',
        total: 'Total', confirmPurchase: 'Confirmer l\'achat',
        purchaseSuccessful: 'Achat réussi !',
        ticketsAdded: 'ticket(s) ajouté(s) avec succès.',
        event: 'Événement', type: 'Type', quantity: 'Quantité', code: 'Code', ok: 'OK',
        pendingPaymentFound: 'Paiement en Attente Trouvé',
        pendingPaymentMessage: 'Vous avez déjà un paiement en attente sur cette application. Vous pouvez annuler le paiement en attente et réessayer, ou attendre qu\'il se termine.',
        ignore: 'Ignorer', cancelAndRetry: 'Annuler et Réessayer',
        paymentError: 'Erreur de paiement',
        pendingPaymentError: 'Un paiement en attente a été trouvé. Veuillez compléter ou annuler le paiement précédent dans votre portefeuille Pi, puis réessayer.',
        paymentCancelled: 'Paiement annulé',
        noSeatsAvailable: 'Aucune place disponible pour cet événement',
        pleaseConnect: 'Veuillez d\'abord connecter votre compte Pi',
        authenticationFailed: 'Échec de l\'authentification. Veuillez réessayer.',
        connectionError: 'Erreur de connexion',
        sessionExpired: 'Session expirée en raison d\'inactivité. Veuillez vous reconnecter.',
        disconnected: 'Vous êtes déconnecté',
        eventNotFound: 'Événement non trouvé', ticketNotFound: 'Ticket non trouvé',
        downloadTicket: 'Télécharger le ticket', ticketDownloaded: 'Ticket téléchargé',
        markUsed: 'Marquer comme utilisé',
        markUsedConfirm: 'Marquer ce ticket comme utilisé ? Cette action est irréversible.',
        ticketMarkedUsed: 'Ticket marqué comme utilisé avec succès !',
        noActiveTickets: 'Aucun ticket actif', noTicketHistory: 'Aucun historique de tickets',
        clearData: 'Effacer mes données', clearDataConfirm: 'Supprimer toutes vos données ?',
        darkMode: 'Mode sombre', all: 'Tous',
        concert: 'Concert', sport: 'Sport', conference: 'Conférence',
        training: 'Formation', cinema: 'Cinéma', festival: 'Festival',
        theatre: 'Théâtre', dance: 'Danse', exhibition: 'Exposition',
        gala: 'Gala', seminar: 'Séminaire', formation: 'Formation',
        fullDescription: 'Description complète', information: 'Informations',
        organizer: 'Organisateur', createdOn: 'Créé le',
        seatsLeft: 'Places restantes', rating: 'Évaluation',
        notYetRated: 'Pas encore évalué', noReviews: 'Aucun avis pour le moment',
        noConditions: 'Aucune condition spécifiée', by: 'Par',
        new: 'Nouveau', soldOut: 'Complet', ended: 'Terminé',
        tickets: 'tickets', views: 'vues',
        footerTitleInfo: 'Infos', footerTitleBetix: 'Betix', footerTitlePartners: 'Partenaires',
        footerTermsSale: 'Conditions de vente', footerTermsUse: 'Conditions d\'utilisation',
        footerPrivacy: 'Politique de confidentialité',
        footerAccessibility: 'Déclaration d\'accessibilité',
        footerPrivacyChoices: 'Choix de confidentialité',
        footerFanGuide: 'Guide du billet fan',
        footerLegal: 'Mentions légales', footerCookies: 'Préférences de cookies',
        footerAbout: 'À propos de nous', footerContact: 'Contactez-nous',
        footerFeedback: 'Votre avis', footerHelp: 'Aide',
        footerJoinCommunity: 'Rejoignez la communauté Betix',
        footerPiNetwork: 'Réseau Pi', footerSecure: 'Sécurisé',
        footerRights: 'Tous droits réservés.',
        footerBuiltOn: 'Construit sur Pi Network | Sécurisé par Blockchain',
        footerSlogan: 'La première plateforme de billetterie décentralisée sur Pi Network',
        footerDesc: 'Plateforme sécurisée pour acheter et vendre des billets avec paiement en Pi.'
    ,
        menu: "Menu",
        scanTicket: "Scanner un billet",
        heroTitle: "La première plateforme de billetterie propulsée par Pi Network",
        connected: "Connecté",
        publish: "Publier",
        viewMyTicket: "Voir mon ticket",
        follow: "S’abonner",
        followers: "Abonnés",
        following: "Abonné",
        myPublications: "Mes publications",
        publishedEvents: "Événements publiés",
        paymentSuccess: "Paiement réussi !",
        paymentPending: "Paiement en attente",
        paymentConfirmed: "Paiement confirmé",
        tryAgain: "Veuillez réessayer.",
        dashboard: "Tableau de bord",
        users: "Utilisateurs",
        activeUsers: "Utilisateurs actifs",
        revenue: "Revenus",
        logout: "Déconnexion",
        save: "Enregistrer",
        loading: "Chargement…",

        reportProfile: 'Signaler le profil',
        viewProfile: 'Voir le profil',
        reportProfilePrompt: 'Pourquoi signalez-vous ce profil ?',
        reportProfileSubmitted: 'Votre signalement a été envoyé.',
        reportProfileFailed: 'Impossible d’envoyer le signalement. Réessayez plus tard.',
        reportReasonOther: 'Autre',
        reportReasonSpam: 'Spam ou profil trompeur',
        reportReasonAbuse: 'Harcèlement ou contenu inapproprié',
        events: 'Événements',
        noPublishedEvents: 'Aucun événement publié pour le moment.',
        betixMember: 'Membre Betix',
        profileNotFound: 'Profil introuvable.',
        profileLoadError: 'Impossible de charger le profil.',
        profileActions: 'Options du profil',
        demoEvent: 'Événement de démonstration',
    },
    es: {
        menu: "Menú",
        scanTicket: "Escanear entrada",
        heroTitle: "La primera plataforma de entradas impulsada por Pi Network",
        connected: "Conectado",
        publish: "Publicar",
        viewMyTicket: "Ver mi entrada",
        follow: "Seguir",
        followers: "Seguidores",
        following: "Siguiendo",
        myPublications: "Mis publicaciones",
        publishedEvents: "Eventos publicados",
        buyTicket: "Comprar entrada",
        paymentSuccess: "¡Pago realizado!",
        paymentError: "Error de pago",
        paymentPending: "Pago pendiente",
        paymentConfirmed: "Pago confirmado",
        tryAgain: "Inténtalo de nuevo.",
        dashboard: "Panel",
        users: "Usuarios",
        activeUsers: "Usuarios activos",
        revenue: "Ingresos",
        tickets: "Entradas",
        logout: "Cerrar sesión",
        save: "Guardar",
        cancel: "Cancelar",
        loading: "Cargando…",
        noEvents: "No se encontraron eventos",
        upcomingEvents: "Próximos eventos",
        profile: "Perfil",
        settings: "Configuración",
        myTickets: "Mis entradas",
        home: "Inicio",
        disconnect: "Desconectar",
        connectPi: "Conectar Pi",

        reportProfile: 'Denunciar perfil',
        viewProfile: 'Ver perfil',
        reportProfilePrompt: '¿Por qué denuncias este perfil?',
        reportProfileSubmitted: 'Tu denuncia ha sido enviada.',
        reportProfileFailed: 'No se pudo enviar la denuncia. Inténtalo más tarde.',
        reportReasonOther: 'Otro',
        reportReasonSpam: 'Spam o perfil engañoso',
        reportReasonAbuse: 'Acoso o contenido inapropiado',
        events: 'Eventos',
        noPublishedEvents: 'Aún no hay eventos publicados.',
        betixMember: 'Miembro de Betix',
        profileNotFound: 'Perfil no encontrado.',
        profileLoadError: 'No se pudo cargar el perfil.',
        profileActions: 'Opciones del perfil',
        demoEvent: 'Evento de demostración',
    },
    pt: {
        menu: "Menu",
        scanTicket: "Ler bilhete",
        heroTitle: "A primeira plataforma de bilhetes impulsionada pela Pi Network",
        connected: "Conectado",
        publish: "Publicar",
        viewMyTicket: "Ver meu bilhete",
        follow: "Seguir",
        followers: "Seguidores",
        following: "A seguir",
        myPublications: "Minhas publicações",
        publishedEvents: "Eventos publicados",
        buyTicket: "Comprar bilhete",
        paymentSuccess: "Pagamento realizado!",
        paymentError: "Erro de pagamento",
        paymentPending: "Pagamento pendente",
        paymentConfirmed: "Pagamento confirmado",
        tryAgain: "Tente novamente.",
        dashboard: "Painel",
        users: "Utilizadores",
        activeUsers: "Utilizadores ativos",
        revenue: "Receita",
        tickets: "Bilhetes",
        logout: "Terminar sessão",
        save: "Guardar",
        cancel: "Cancelar",
        loading: "A carregar…",
        noEvents: "Nenhum evento encontrado",
        upcomingEvents: "Próximos eventos",
        profile: "Perfil",
        settings: "Definições",
        myTickets: "Meus bilhetes",
        home: "Início",
        disconnect: "Desconectar",
        connectPi: "Conectar Pi",

        reportProfile: 'Denunciar perfil',
        viewProfile: 'Ver perfil',
        reportProfilePrompt: 'Por que está a denunciar este perfil?',
        reportProfileSubmitted: 'A sua denúncia foi enviada.',
        reportProfileFailed: 'Não foi possível enviar a denúncia. Tente novamente mais tarde.',
        reportReasonOther: 'Outro',
        reportReasonSpam: 'Spam ou perfil enganoso',
        reportReasonAbuse: 'Assédio ou conteúdo impróprio',
        events: 'Eventos',
        noPublishedEvents: 'Ainda não há eventos publicados.',
        betixMember: 'Membro Betix',
        profileNotFound: 'Perfil não encontrado.',
        profileLoadError: 'Não foi possível carregar o perfil.',
        profileActions: 'Opções do perfil',
        demoEvent: 'Evento de demonstração',
    },
    de: {
        menu: "Menü",
        scanTicket: "Ticket scannen",
        heroTitle: "Die erste Ticketplattform mit Pi Network",
        connected: "Verbunden",
        publish: "Veröffentlichen",
        viewMyTicket: "Mein Ticket ansehen",
        follow: "Folgen",
        followers: "Follower",
        following: "Folge ich",
        myPublications: "Meine Beiträge",
        publishedEvents: "Veröffentlichte Events",
        buyTicket: "Ticket kaufen",
        paymentSuccess: "Zahlung erfolgreich!",
        paymentError: "Zahlungsfehler",
        paymentPending: "Zahlung ausstehend",
        paymentConfirmed: "Zahlung bestätigt",
        tryAgain: "Bitte erneut versuchen.",
        dashboard: "Dashboard",
        users: "Benutzer",
        activeUsers: "Aktive Benutzer",
        revenue: "Umsatz",
        tickets: "Tickets",
        logout: "Abmelden",
        save: "Speichern",
        cancel: "Abbrechen",
        loading: "Wird geladen…",
        noEvents: "Keine Events gefunden",
        upcomingEvents: "Kommende Events",
        profile: "Profil",
        settings: "Einstellungen",
        myTickets: "Meine Tickets",
        home: "Startseite",
        disconnect: "Trennen",
        connectPi: "Pi verbinden",

        reportProfile: 'Profil melden',
        viewProfile: 'Profil ansehen',
        reportProfilePrompt: 'Warum melden Sie dieses Profil?',
        reportProfileSubmitted: 'Ihre Meldung wurde gesendet.',
        reportProfileFailed: 'Meldung konnte nicht gesendet werden. Bitte später erneut versuchen.',
        reportReasonOther: 'Sonstiges',
        reportReasonSpam: 'Spam oder irreführendes Profil',
        reportReasonAbuse: 'Belästigung oder unangemessene Inhalte',
        events: 'Events',
        noPublishedEvents: 'Noch keine Events veröffentlicht.',
        betixMember: 'Betix-Mitglied',
        profileNotFound: 'Profil nicht gefunden.',
        profileLoadError: 'Profil konnte nicht geladen werden.',
        profileActions: 'Profiloptionen',
        demoEvent: 'Demo-Veranstaltung',
    },
    it: {
        menu: "Menu",
        scanTicket: "Scansiona biglietto",
        heroTitle: "La prima piattaforma di biglietteria basata su Pi Network",
        connected: "Connesso",
        publish: "Pubblica",
        viewMyTicket: "Visualizza il mio biglietto",
        follow: "Segui",
        followers: "Follower",
        following: "Seguiti",
        myPublications: "Le mie pubblicazioni",
        publishedEvents: "Eventi pubblicati",
        buyTicket: "Acquista biglietto",
        paymentSuccess: "Pagamento riuscito!",
        paymentError: "Errore di pagamento",
        paymentPending: "Pagamento in sospeso",
        paymentConfirmed: "Pagamento confermato",
        tryAgain: "Riprova.",
        dashboard: "Dashboard",
        users: "Utenti",
        activeUsers: "Utenti attivi",
        revenue: "Entrate",
        tickets: "Biglietti",
        logout: "Esci",
        save: "Salva",
        cancel: "Annulla",
        loading: "Caricamento…",
        noEvents: "Nessun evento trovato",
        upcomingEvents: "Prossimi eventi",
        profile: "Profilo",
        settings: "Impostazioni",
        myTickets: "I miei biglietti",
        home: "Home",
        disconnect: "Disconnetti",
        connectPi: "Connetti Pi",

        reportProfile: 'Segnala profilo',
        viewProfile: 'Visualizza profilo',
        reportProfilePrompt: 'Perché stai segnalando questo profilo?',
        reportProfileSubmitted: 'La segnalazione è stata inviata.',
        reportProfileFailed: 'Impossibile inviare la segnalazione. Riprova più tardi.',
        reportReasonOther: 'Altro',
        reportReasonSpam: 'Spam o profilo ingannevole',
        reportReasonAbuse: 'Molestie o contenuti inappropriati',
        events: 'Eventi',
        noPublishedEvents: 'Nessun evento pubblicato.',
        betixMember: 'Membro Betix',
        profileNotFound: 'Profilo non trovato.',
        profileLoadError: 'Impossibile caricare il profilo.',
        profileActions: 'Opzioni del profilo',
        demoEvent: 'Evento dimostrativo',
    },
    id: {
        menu: "Menu",
        scanTicket: "Pindai tiket",
        heroTitle: "Platform tiket pertama yang didukung Pi Network",
        connected: "Terhubung",
        publish: "Terbitkan",
        viewMyTicket: "Lihat tiket saya",
        follow: "Ikuti",
        followers: "Pengikut",
        following: "Mengikuti",
        myPublications: "Publikasi saya",
        publishedEvents: "Acara yang diterbitkan",
        buyTicket: "Beli tiket",
        paymentSuccess: "Pembayaran berhasil!",
        paymentError: "Kesalahan pembayaran",
        paymentPending: "Pembayaran tertunda",
        paymentConfirmed: "Pembayaran dikonfirmasi",
        tryAgain: "Silakan coba lagi.",
        dashboard: "Dasbor",
        users: "Pengguna",
        activeUsers: "Pengguna aktif",
        revenue: "Pendapatan",
        tickets: "Tiket",
        logout: "Keluar",
        save: "Simpan",
        cancel: "Batal",
        loading: "Memuat…",
        noEvents: "Acara tidak ditemukan",
        upcomingEvents: "Acara mendatang",
        profile: "Profil",
        settings: "Pengaturan",
        myTickets: "Tiket saya",
        home: "Beranda",
        disconnect: "Putuskan",
        connectPi: "Hubungkan Pi",

        reportProfile: 'Laporkan profil',
        viewProfile: 'Lihat profil',
        reportProfilePrompt: 'Mengapa Anda melaporkan profil ini?',
        reportProfileSubmitted: 'Laporan Anda telah dikirim.',
        reportProfileFailed: 'Laporan tidak dapat dikirim. Coba lagi nanti.',
        reportReasonOther: 'Lainnya',
        reportReasonSpam: 'Spam atau profil menyesatkan',
        reportReasonAbuse: 'Pelecehan atau konten tidak pantas',
        events: 'Acara',
        noPublishedEvents: 'Belum ada acara yang dipublikasikan.',
        betixMember: 'Anggota Betix',
        profileNotFound: 'Profil tidak ditemukan.',
        profileLoadError: 'Profil tidak dapat dimuat.',
        profileActions: 'Opsi profil',
        demoEvent: 'Acara Demo',
    },
    zh: {
        menu: "菜单",
        scanTicket: "扫描门票",
        heroTitle: "由 Pi Network 支持的首个票务平台",
        connected: "已连接",
        publish: "发布",
        viewMyTicket: "查看我的门票",
        follow: "关注",
        followers: "粉丝",
        following: "正在关注",
        myPublications: "我的发布",
        publishedEvents: "已发布活动",
        buyTicket: "购买门票",
        paymentSuccess: "支付成功！",
        paymentError: "支付错误",
        paymentPending: "支付处理中",
        paymentConfirmed: "支付已确认",
        tryAgain: "请重试。",
        dashboard: "管理面板",
        users: "用户",
        activeUsers: "活跃用户",
        revenue: "收入",
        tickets: "门票",
        logout: "退出登录",
        save: "保存",
        cancel: "取消",
        loading: "加载中…",
        noEvents: "未找到活动",
        upcomingEvents: "即将举行的活动",
        profile: "个人资料",
        settings: "设置",
        myTickets: "我的门票",
        home: "首页",
        disconnect: "断开连接",
        connectPi: "连接 Pi",

        reportProfile: '举报个人资料',
        viewProfile: '查看个人资料',
        reportProfilePrompt: '您为什么要举报此个人资料？',
        reportProfileSubmitted: '举报已提交。',
        reportProfileFailed: '无法提交举报，请稍后重试。',
        reportReasonOther: '其他',
        reportReasonSpam: '垃圾信息或误导性资料',
        reportReasonAbuse: '骚扰或不当内容',
        events: '活动',
        noPublishedEvents: '尚未发布活动。',
        betixMember: 'Betix 成员',
        profileNotFound: '未找到个人资料。',
        profileLoadError: '无法加载个人资料。',
        profileActions: '个人资料选项',
        demoEvent: '演示活动',
    },
    ja: {
        menu: "メニュー",
        scanTicket: "チケットをスキャン",
        heroTitle: "Pi Networkを活用した初のチケットプラットフォーム",
        connected: "接続済み",
        publish: "公開",
        viewMyTicket: "チケットを見る",
        follow: "フォロー",
        followers: "フォロワー",
        following: "フォロー中",
        myPublications: "自分の投稿",
        publishedEvents: "公開したイベント",
        buyTicket: "チケットを購入",
        paymentSuccess: "支払いが完了しました！",
        paymentError: "支払いエラー",
        paymentPending: "支払い処理中",
        paymentConfirmed: "支払い確認済み",
        tryAgain: "もう一度お試しください。",
        dashboard: "ダッシュボード",
        users: "ユーザー",
        activeUsers: "アクティブユーザー",
        revenue: "収益",
        tickets: "チケット",
        logout: "ログアウト",
        save: "保存",
        cancel: "キャンセル",
        loading: "読み込み中…",
        noEvents: "イベントが見つかりません",
        upcomingEvents: "開催予定のイベント",
        profile: "プロフィール",
        settings: "設定",
        myTickets: "マイチケット",
        home: "ホーム",
        disconnect: "切断",
        connectPi: "Piに接続",

        reportProfile: 'プロフィールを報告',
        viewProfile: 'プロフィールを見る',
        reportProfilePrompt: 'このプロフィールを報告する理由を選んでください。',
        reportProfileSubmitted: '報告を送信しました。',
        reportProfileFailed: '報告を送信できませんでした。後でもう一度お試しください。',
        reportReasonOther: 'その他',
        reportReasonSpam: 'スパムまたは誤解を招くプロフィール',
        reportReasonAbuse: '嫌がらせまたは不適切なコンテンツ',
        events: 'イベント',
        noPublishedEvents: '公開されたイベントはありません。',
        betixMember: 'Betixメンバー',
        profileNotFound: 'プロフィールが見つかりません。',
        profileLoadError: 'プロフィールを読み込めません。',
        profileActions: 'プロフィールのオプション',
        demoEvent: 'デモイベント',
    },
    ko: {
        menu: "메뉴",
        scanTicket: "티켓 스캔",
        heroTitle: "Pi Network 기반 최초의 티켓 플랫폼",
        connected: "연결됨",
        publish: "게시",
        viewMyTicket: "내 티켓 보기",
        follow: "팔로우",
        followers: "팔로워",
        following: "팔로잉",
        myPublications: "내 게시물",
        publishedEvents: "게시한 이벤트",
        buyTicket: "티켓 구매",
        paymentSuccess: "결제가 완료되었습니다!",
        paymentError: "결제 오류",
        paymentPending: "결제 대기 중",
        paymentConfirmed: "결제 확인됨",
        tryAgain: "다시 시도해 주세요.",
        dashboard: "대시보드",
        users: "사용자",
        activeUsers: "활성 사용자",
        revenue: "수익",
        tickets: "티켓",
        logout: "로그아웃",
        save: "저장",
        cancel: "취소",
        loading: "불러오는 중…",
        noEvents: "이벤트를 찾을 수 없습니다",
        upcomingEvents: "예정된 이벤트",
        profile: "프로필",
        settings: "설정",
        myTickets: "내 티켓",
        home: "홈",
        disconnect: "연결 해제",
        connectPi: "Pi 연결",

        reportProfile: '프로필 신고',
        viewProfile: '프로필 보기',
        reportProfilePrompt: '이 프로필을 신고하는 이유는 무엇인가요?',
        reportProfileSubmitted: '신고가 접수되었습니다.',
        reportProfileFailed: '신고를 제출할 수 없습니다. 나중에 다시 시도해 주세요.',
        reportReasonOther: '기타',
        reportReasonSpam: '스팸 또는 허위 프로필',
        reportReasonAbuse: '괴롭힘 또는 부적절한 콘텐츠',
        events: '이벤트',
        noPublishedEvents: '게시된 이벤트가 없습니다.',
        betixMember: 'Betix 회원',
        profileNotFound: '프로필을 찾을 수 없습니다.',
        profileLoadError: '프로필을 불러올 수 없습니다.',
        profileActions: '프로필 옵션',
        demoEvent: '데모 이벤트',
    },
    ru: {
        menu: "Меню",
        scanTicket: "Сканировать билет",
        heroTitle: "Первая билетная платформа на базе Pi Network",
        connected: "Подключено",
        publish: "Опубликовать",
        viewMyTicket: "Посмотреть мой билет",
        follow: "Подписаться",
        followers: "Подписчики",
        following: "Подписки",
        myPublications: "Мои публикации",
        publishedEvents: "Опубликованные события",
        buyTicket: "Купить билет",
        paymentSuccess: "Оплата прошла успешно!",
        paymentError: "Ошибка оплаты",
        paymentPending: "Платёж ожидает обработки",
        paymentConfirmed: "Платёж подтверждён",
        tryAgain: "Попробуйте ещё раз.",
        dashboard: "Панель управления",
        users: "Пользователи",
        activeUsers: "Активные пользователи",
        revenue: "Доход",
        tickets: "Билеты",
        logout: "Выйти",
        save: "Сохранить",
        cancel: "Отмена",
        loading: "Загрузка…",
        noEvents: "События не найдены",
        upcomingEvents: "Предстоящие события",
        profile: "Профиль",
        settings: "Настройки",
        myTickets: "Мои билеты",
        home: "Главная",
        disconnect: "Отключить",
        connectPi: "Подключить Pi",

        reportProfile: 'Пожаловаться на профиль',
        viewProfile: 'Посмотреть профиль',
        reportProfilePrompt: 'Почему вы жалуетесь на этот профиль?',
        reportProfileSubmitted: 'Жалоба отправлена.',
        reportProfileFailed: 'Не удалось отправить жалобу. Повторите попытку позже.',
        reportReasonOther: 'Другое',
        reportReasonSpam: 'Спам или вводящий в заблуждение профиль',
        reportReasonAbuse: 'Преследование или неприемлемый контент',
        events: 'События',
        noPublishedEvents: 'Опубликованных событий пока нет.',
        betixMember: 'Участник Betix',
        profileNotFound: 'Профиль не найден.',
        profileLoadError: 'Не удалось загрузить профиль.',
        profileActions: 'Параметры профиля',
        demoEvent: 'Демонстрационное событие',
    },
    ar: {
        menu: "القائمة",
        scanTicket: "مسح التذكرة",
        heroTitle: "أول منصة تذاكر مدعومة بشبكة Pi Network",
        connected: "متصل",
        publish: "نشر",
        viewMyTicket: "عرض تذكرتي",
        follow: "متابعة",
        followers: "المتابعون",
        following: "أتابع",
        myPublications: "منشوراتي",
        publishedEvents: "الفعاليات المنشورة",
        buyTicket: "شراء تذكرة",
        paymentSuccess: "تم الدفع بنجاح!",
        paymentError: "خطأ في الدفع",
        paymentPending: "الدفع قيد الانتظار",
        paymentConfirmed: "تم تأكيد الدفع",
        tryAgain: "يرجى المحاولة مرة أخرى.",
        dashboard: "لوحة التحكم",
        users: "المستخدمون",
        activeUsers: "المستخدمون النشطون",
        revenue: "الإيرادات",
        tickets: "التذاكر",
        logout: "تسجيل الخروج",
        save: "حفظ",
        cancel: "إلغاء",
        loading: "جارٍ التحميل…",
        noEvents: "لم يتم العثور على فعاليات",
        upcomingEvents: "الفعاليات القادمة",
        profile: "الملف الشخصي",
        settings: "الإعدادات",
        myTickets: "تذاكري",
        home: "الرئيسية",
        disconnect: "قطع الاتصال",
        connectPi: "الاتصال بـ Pi",

        reportProfile: 'الإبلاغ عن الملف الشخصي',
        viewProfile: 'عرض الملف الشخصي',
        reportProfilePrompt: 'لماذا تريد الإبلاغ عن هذا الملف؟',
        reportProfileSubmitted: 'تم إرسال بلاغك.',
        reportProfileFailed: 'تعذر إرسال البلاغ. حاول مرة أخرى لاحقًا.',
        reportReasonOther: 'أخرى',
        reportReasonSpam: 'رسائل مزعجة أو ملف مضلل',
        reportReasonAbuse: 'مضايقة أو محتوى غير لائق',
        events: 'الفعاليات',
        noPublishedEvents: 'لا توجد فعاليات منشورة بعد.',
        betixMember: 'عضو Betix',
        profileNotFound: 'لم يتم العثور على الملف الشخصي.',
        profileLoadError: 'تعذر تحميل الملف الشخصي.',
        profileActions: 'خيارات الملف الشخصي',
        demoEvent: 'فعالية تجريبية',
    },
    hi: {
        menu: "मेनू",
        scanTicket: "टिकट स्कैन करें",
        heroTitle: "Pi Network द्वारा संचालित पहला टिकटिंग प्लेटफ़ॉर्म",
        connected: "कनेक्टेड",
        publish: "प्रकाशित करें",
        viewMyTicket: "मेरा टिकट देखें",
        follow: "फ़ॉलो करें",
        followers: "फ़ॉलोअर्स",
        following: "फ़ॉलो किए गए",
        myPublications: "मेरी पोस्ट",
        publishedEvents: "प्रकाशित कार्यक्रम",
        buyTicket: "टिकट खरीदें",
        paymentSuccess: "भुगतान सफल!",
        paymentError: "भुगतान त्रुटि",
        paymentPending: "भुगतान लंबित",
        paymentConfirmed: "भुगतान की पुष्टि हुई",
        tryAgain: "कृपया फिर से प्रयास करें।",
        dashboard: "डैशबोर्ड",
        users: "उपयोगकर्ता",
        activeUsers: "सक्रिय उपयोगकर्ता",
        revenue: "राजस्व",
        tickets: "टिकट",
        logout: "लॉग आउट",
        save: "सहेजें",
        cancel: "रद्द करें",
        loading: "लोड हो रहा है…",
        noEvents: "कोई कार्यक्रम नहीं मिला",
        upcomingEvents: "आगामी कार्यक्रम",
        profile: "प्रोफ़ाइल",
        settings: "सेटिंग्स",
        myTickets: "मेरे टिकट",
        home: "होम",
        disconnect: "डिस्कनेक्ट",
        connectPi: "Pi कनेक्ट करें",

        reportProfile: 'प्रोफ़ाइल की रिपोर्ट करें',
        viewProfile: 'प्रोफ़ाइल देखें',
        reportProfilePrompt: 'आप इस प्रोफ़ाइल की रिपोर्ट क्यों कर रहे हैं?',
        reportProfileSubmitted: 'आपकी रिपोर्ट भेज दी गई है।',
        reportProfileFailed: 'रिपोर्ट भेजने में असमर्थ। कृपया बाद में पुनः प्रयास करें।',
        reportReasonOther: 'अन्य',
        reportReasonSpam: 'स्पैम या भ्रामक प्रोफ़ाइल',
        reportReasonAbuse: 'उत्पीड़न या अनुचित सामग्री',
        events: 'इवेंट',
        noPublishedEvents: 'अभी तक कोई इवेंट प्रकाशित नहीं हुआ।',
        betixMember: 'Betix सदस्य',
        profileNotFound: 'प्रोफ़ाइल नहीं मिली।',
        profileLoadError: 'प्रोफ़ाइल लोड नहीं हो सकी।',
        profileActions: 'प्रोफ़ाइल विकल्प',
        demoEvent: 'डेमो इवेंट',
    }
};

const betixExtraTranslations = {'en': {'concert': 'Concert', 'sport': 'Sport', 'conference': 'Conference', 'training': 'Training', 'cinema': 'Cinema', 'festival': 'Festival', 'theatre': 'Theatre', 'dance': 'Dance', 'exhibition': 'Exhibition', 'gala': 'Gala', 'seminar': 'Seminar', 'formation': 'Course', 'subtotal': 'Subtotal', 'serviceFee': 'Service fee (2%)', 'total': 'Total', 'chooseQuantity': 'Choose quantity', 'confirmPurchase': 'Confirm purchase', 'cancel': 'Cancel', 'securePayment': 'Secure Pi payment', 'publishEvent': 'Publish event', 'eventCategory': 'Event category', 'eventTitle': 'Event title', 'eventDescription': 'Event description', 'eventLocation': 'Event location', 'eventDateTime': 'Date and time', 'ticketQuantity': 'Number of tickets', 'chatSupport': 'Betix support', 'chatOnline': 'Online', 'chatPlaceholder': 'Type your message...', 'chatSend': 'Send'}, 'fr': {'concert': 'Concert', 'sport': 'Sport', 'conference': 'Conférence', 'training': 'Formation', 'cinema': 'Cinéma', 'festival': 'Festival', 'theatre': 'Théâtre', 'dance': 'Danse', 'exhibition': 'Exposition', 'gala': 'Gala', 'seminar': 'Séminaire', 'formation': 'Cours', 'subtotal': 'Sous-total', 'serviceFee': 'Frais de service (2 %)', 'total': 'Total', 'chooseQuantity': 'Choisir la quantité', 'confirmPurchase': 'Confirmer l’achat', 'cancel': 'Annuler', 'securePayment': 'Paiement sécurisé en Pi', 'publishEvent': 'Publier l’événement', 'eventCategory': 'Catégorie de l’événement', 'eventTitle': 'Titre de l’événement', 'eventDescription': 'Description de l’événement', 'eventLocation': 'Lieu de l’événement', 'eventDateTime': 'Date et heure', 'ticketQuantity': 'Nombre de billets', 'chatSupport': 'Assistance Betix', 'chatOnline': 'En ligne', 'chatPlaceholder': 'Écrivez votre message…', 'chatSend': 'Envoyer'}, 'es': {'concert': 'Concierto', 'sport': 'Deporte', 'conference': 'Conferencia', 'training': 'Formación', 'cinema': 'Cine', 'festival': 'Festival', 'theatre': 'Teatro', 'dance': 'Danza', 'exhibition': 'Exposición', 'gala': 'Gala', 'seminar': 'Seminario', 'formation': 'Curso', 'subtotal': 'Subtotal', 'serviceFee': 'Tarifa de servicio (2 %)', 'total': 'Total', 'chooseQuantity': 'Elegir cantidad', 'confirmPurchase': 'Confirmar compra', 'cancel': 'Cancelar', 'securePayment': 'Pago seguro con Pi', 'publishEvent': 'Publicar evento', 'eventCategory': 'Categoría del evento', 'eventTitle': 'Título del evento', 'eventDescription': 'Descripción del evento', 'eventLocation': 'Ubicación del evento', 'eventDateTime': 'Fecha y hora', 'ticketQuantity': 'Número de entradas', 'chatSupport': 'Soporte Betix', 'chatOnline': 'En línea', 'chatPlaceholder': 'Escribe tu mensaje…', 'chatSend': 'Enviar'}, 'pt': {'concert': 'Concerto', 'sport': 'Desporto', 'conference': 'Conferência', 'training': 'Formação', 'cinema': 'Cinema', 'festival': 'Festival', 'theatre': 'Teatro', 'dance': 'Dança', 'exhibition': 'Exposição', 'gala': 'Gala', 'seminar': 'Seminário', 'formation': 'Curso', 'subtotal': 'Subtotal', 'serviceFee': 'Taxa de serviço (2%)', 'total': 'Total', 'chooseQuantity': 'Escolher quantidade', 'confirmPurchase': 'Confirmar compra', 'cancel': 'Cancelar', 'securePayment': 'Pagamento seguro em Pi', 'publishEvent': 'Publicar evento', 'eventCategory': 'Categoria do evento', 'eventTitle': 'Título do evento', 'eventDescription': 'Descrição do evento', 'eventLocation': 'Local do evento', 'eventDateTime': 'Data e hora', 'ticketQuantity': 'Número de bilhetes', 'chatSupport': 'Suporte Betix', 'chatOnline': 'Online', 'chatPlaceholder': 'Escreva a sua mensagem…', 'chatSend': 'Enviar'}, 'de': {'concert': 'Konzert', 'sport': 'Sport', 'conference': 'Konferenz', 'training': 'Schulung', 'cinema': 'Kino', 'festival': 'Festival', 'theatre': 'Theater', 'dance': 'Tanz', 'exhibition': 'Ausstellung', 'gala': 'Gala', 'seminar': 'Seminar', 'formation': 'Kurs', 'subtotal': 'Zwischensumme', 'serviceFee': 'Servicegebühr (2 %)', 'total': 'Gesamt', 'chooseQuantity': 'Menge wählen', 'confirmPurchase': 'Kauf bestätigen', 'cancel': 'Abbrechen', 'securePayment': 'Sichere Pi-Zahlung', 'publishEvent': 'Veranstaltung veröffentlichen', 'eventCategory': 'Veranstaltungskategorie', 'eventTitle': 'Veranstaltungstitel', 'eventDescription': 'Veranstaltungsbeschreibung', 'eventLocation': 'Veranstaltungsort', 'eventDateTime': 'Datum und Uhrzeit', 'ticketQuantity': 'Anzahl der Tickets', 'chatSupport': 'Betix Support', 'chatOnline': 'Online', 'chatPlaceholder': 'Nachricht eingeben…', 'chatSend': 'Senden'}, 'it': {'concert': 'Concerto', 'sport': 'Sport', 'conference': 'Conferenza', 'training': 'Formazione', 'cinema': 'Cinema', 'festival': 'Festival', 'theatre': 'Teatro', 'dance': 'Danza', 'exhibition': 'Mostra', 'gala': 'Gala', 'seminar': 'Seminario', 'formation': 'Corso', 'subtotal': 'Subtotale', 'serviceFee': 'Commissione di servizio (2%)', 'total': 'Totale', 'chooseQuantity': 'Scegli la quantità', 'confirmPurchase': 'Conferma acquisto', 'cancel': 'Annulla', 'securePayment': 'Pagamento sicuro in Pi', 'publishEvent': 'Pubblica evento', 'eventCategory': 'Categoria evento', 'eventTitle': 'Titolo evento', 'eventDescription': 'Descrizione evento', 'eventLocation': 'Luogo evento', 'eventDateTime': 'Data e ora', 'ticketQuantity': 'Numero di biglietti', 'chatSupport': 'Assistenza Betix', 'chatOnline': 'Online', 'chatPlaceholder': 'Scrivi il tuo messaggio…', 'chatSend': 'Invia'}, 'id': {'concert': 'Konser', 'sport': 'Olahraga', 'conference': 'Konferensi', 'training': 'Pelatihan', 'cinema': 'Bioskop', 'festival': 'Festival', 'theatre': 'Teater', 'dance': 'Tari', 'exhibition': 'Pameran', 'gala': 'Gala', 'seminar': 'Seminar', 'formation': 'Kursus', 'subtotal': 'Subtotal', 'serviceFee': 'Biaya layanan (2%)', 'total': 'Total', 'chooseQuantity': 'Pilih jumlah', 'confirmPurchase': 'Konfirmasi pembelian', 'cancel': 'Batal', 'securePayment': 'Pembayaran Pi aman', 'publishEvent': 'Terbitkan acara', 'eventCategory': 'Kategori acara', 'eventTitle': 'Judul acara', 'eventDescription': 'Deskripsi acara', 'eventLocation': 'Lokasi acara', 'eventDateTime': 'Tanggal dan waktu', 'ticketQuantity': 'Jumlah tiket', 'chatSupport': 'Dukungan Betix', 'chatOnline': 'Online', 'chatPlaceholder': 'Ketik pesan Anda…', 'chatSend': 'Kirim'}, 'zh': {'concert': '音乐会', 'sport': '体育', 'conference': '会议', 'training': '培训', 'cinema': '电影', 'festival': '节日', 'theatre': '戏剧', 'dance': '舞蹈', 'exhibition': '展览', 'gala': '晚会', 'seminar': '研讨会', 'formation': '课程', 'subtotal': '小计', 'serviceFee': '服务费（2%）', 'total': '总计', 'chooseQuantity': '选择数量', 'confirmPurchase': '确认购买', 'cancel': '取消', 'securePayment': 'Pi 安全支付', 'publishEvent': '发布活动', 'eventCategory': '活动类别', 'eventTitle': '活动标题', 'eventDescription': '活动描述', 'eventLocation': '活动地点', 'eventDateTime': '日期和时间', 'ticketQuantity': '门票数量', 'chatSupport': 'Betix 客服', 'chatOnline': '在线', 'chatPlaceholder': '输入您的消息…', 'chatSend': '发送'}, 'ja': {'concert': 'コンサート', 'sport': 'スポーツ', 'conference': '会議', 'training': '研修', 'cinema': '映画', 'festival': 'フェスティバル', 'theatre': '演劇', 'dance': 'ダンス', 'exhibition': '展示会', 'gala': 'ガラ', 'seminar': 'セミナー', 'formation': '講座', 'subtotal': '小計', 'serviceFee': 'サービス料（2%）', 'total': '合計', 'chooseQuantity': '枚数を選択', 'confirmPurchase': '購入を確定', 'cancel': 'キャンセル', 'securePayment': 'Pi安全決済', 'publishEvent': 'イベントを公開', 'eventCategory': 'イベントカテゴリ', 'eventTitle': 'イベント名', 'eventDescription': 'イベント説明', 'eventLocation': '開催場所', 'eventDateTime': '日時', 'ticketQuantity': 'チケット枚数', 'chatSupport': 'Betixサポート', 'chatOnline': 'オンライン', 'chatPlaceholder': 'メッセージを入力…', 'chatSend': '送信'}, 'ko': {'concert': '콘서트', 'sport': '스포츠', 'conference': '컨퍼런스', 'training': '교육', 'cinema': '영화', 'festival': '축제', 'theatre': '연극', 'dance': '댄스', 'exhibition': '전시회', 'gala': '갈라', 'seminar': '세미나', 'formation': '강좌', 'subtotal': '소계', 'serviceFee': '서비스 수수료 (2%)', 'total': '합계', 'chooseQuantity': '수량 선택', 'confirmPurchase': '구매 확인', 'cancel': '취소', 'securePayment': '안전한 Pi 결제', 'publishEvent': '이벤트 게시', 'eventCategory': '이벤트 카테고리', 'eventTitle': '이벤트 제목', 'eventDescription': '이벤트 설명', 'eventLocation': '이벤트 장소', 'eventDateTime': '날짜 및 시간', 'ticketQuantity': '티켓 수량', 'chatSupport': 'Betix 지원', 'chatOnline': '온라인', 'chatPlaceholder': '메시지를 입력하세요…', 'chatSend': '보내기'}, 'ru': {'concert': 'Концерт', 'sport': 'Спорт', 'conference': 'Конференция', 'training': 'Обучение', 'cinema': 'Кино', 'festival': 'Фестиваль', 'theatre': 'Театр', 'dance': 'Танцы', 'exhibition': 'Выставка', 'gala': 'Гала-вечер', 'seminar': 'Семинар', 'formation': 'Курс', 'subtotal': 'Промежуточный итог', 'serviceFee': 'Сервисный сбор (2%)', 'total': 'Итого', 'chooseQuantity': 'Выберите количество', 'confirmPurchase': 'Подтвердить покупку', 'cancel': 'Отмена', 'securePayment': 'Безопасная оплата Pi', 'publishEvent': 'Опубликовать событие', 'eventCategory': 'Категория события', 'eventTitle': 'Название события', 'eventDescription': 'Описание события', 'eventLocation': 'Место проведения', 'eventDateTime': 'Дата и время', 'ticketQuantity': 'Количество билетов', 'chatSupport': 'Поддержка Betix', 'chatOnline': 'В сети', 'chatPlaceholder': 'Введите сообщение…', 'chatSend': 'Отправить'}, 'ar': {'concert': 'حفلة موسيقية', 'sport': 'رياضة', 'conference': 'مؤتمر', 'training': 'تدريب', 'cinema': 'سينما', 'festival': 'مهرجان', 'theatre': 'مسرح', 'dance': 'رقص', 'exhibition': 'معرض', 'gala': 'حفل', 'seminar': 'ندوة', 'formation': 'دورة', 'subtotal': 'المجموع الفرعي', 'serviceFee': 'رسوم الخدمة (2%)', 'total': 'الإجمالي', 'chooseQuantity': 'اختر الكمية', 'confirmPurchase': 'تأكيد الشراء', 'cancel': 'إلغاء', 'securePayment': 'دفع آمن بعملة Pi', 'publishEvent': 'نشر الفعالية', 'eventCategory': 'فئة الفعالية', 'eventTitle': 'عنوان الفعالية', 'eventDescription': 'وصف الفعالية', 'eventLocation': 'موقع الفعالية', 'eventDateTime': 'التاريخ والوقت', 'ticketQuantity': 'عدد التذاكر', 'chatSupport': 'دعم Betix', 'chatOnline': 'متصل', 'chatPlaceholder': 'اكتب رسالتك…', 'chatSend': 'إرسال'}, 'hi': {'concert': 'संगीत कार्यक्रम', 'sport': 'खेल', 'conference': 'सम्मेलन', 'training': 'प्रशिक्षण', 'cinema': 'सिनेमा', 'festival': 'महोत्सव', 'theatre': 'रंगमंच', 'dance': 'नृत्य', 'exhibition': 'प्रदर्शनी', 'gala': 'समारोह', 'seminar': 'सेमिनार', 'formation': 'पाठ्यक्रम', 'subtotal': 'उप-योग', 'serviceFee': 'सेवा शुल्क (2%)', 'total': 'कुल', 'chooseQuantity': 'मात्रा चुनें', 'confirmPurchase': 'खरीद की पुष्टि करें', 'cancel': 'रद्द करें', 'securePayment': 'सुरक्षित Pi भुगतान', 'publishEvent': 'कार्यक्रम प्रकाशित करें', 'eventCategory': 'कार्यक्रम श्रेणी', 'eventTitle': 'कार्यक्रम का शीर्षक', 'eventDescription': 'कार्यक्रम का विवरण', 'eventLocation': 'कार्यक्रम का स्थान', 'eventDateTime': 'दिनांक और समय', 'ticketQuantity': 'टिकटों की संख्या', 'chatSupport': 'Betix सहायता', 'chatOnline': 'ऑनलाइन', 'chatPlaceholder': 'अपना संदेश लिखें…', 'chatSend': 'भेजें'}};

let currentLang = 'en';
const betixLocaleCompletion = {"en": {"bio": "Bio", "editBio": "Edit bio", "saveBio": "Save bio", "bioPlaceholder": "Tell people about yourself...", "joinedBetix": "Joined Betix", "followers": "Followers", "following": "Following", "publishedEvents": "Published events", "demoEvent": "Demo Event", "concert": "Concert", "sport": "Sport", "conference": "Conference", "training": "Training", "cinema": "Cinema", "festival": "Festival", "theatre": "Theatre", "dance": "Dance", "exhibition": "Exhibition", "gala": "Gala", "seminar": "Seminar", "formation": "Course"}, "fr": {"bio": "Biographie", "editBio": "Modifier la bio", "saveBio": "Enregistrer la bio", "bioPlaceholder": "Présentez-vous en quelques mots...", "joinedBetix": "A rejoint Betix", "followers": "Abonnés", "following": "Abonnements", "publishedEvents": "Événements publiés", "demoEvent": "Événement démo", "concert": "Concert", "sport": "Sport", "conference": "Conférence", "training": "Formation", "cinema": "Cinéma", "festival": "Festival", "theatre": "Théâtre", "dance": "Danse", "exhibition": "Exposition", "gala": "Gala", "seminar": "Séminaire", "formation": "Cours"}, "es": {"bio": "Biografía", "editBio": "Editar biografía", "saveBio": "Guardar biografía", "bioPlaceholder": "Cuéntales algo sobre ti...", "joinedBetix": "Se unió a Betix", "followers": "Seguidores", "following": "Siguiendo", "publishedEvents": "Eventos publicados", "demoEvent": "Evento de demostración", "concert": "Concierto", "sport": "Deporte", "conference": "Conferencia", "training": "Formación", "cinema": "Cine", "festival": "Festival", "theatre": "Teatro", "dance": "Danza", "exhibition": "Exposición", "gala": "Gala", "seminar": "Seminario", "formation": "Curso"}, "pt": {"bio": "Biografia", "editBio": "Editar biografia", "saveBio": "Guardar biografia", "bioPlaceholder": "Conte um pouco sobre você...", "joinedBetix": "Entrou no Betix", "followers": "Seguidores", "following": "A seguir", "publishedEvents": "Eventos publicados", "demoEvent": "Evento de demonstração", "concert": "Concerto", "sport": "Desporto", "conference": "Conferência", "training": "Formação", "cinema": "Cinema", "festival": "Festival", "theatre": "Teatro", "dance": "Dança", "exhibition": "Exposição", "gala": "Gala", "seminar": "Seminário", "formation": "Curso"}, "de": {"bio": "Biografie", "editBio": "Biografie bearbeiten", "saveBio": "Biografie speichern", "bioPlaceholder": "Erzähle etwas über dich...", "joinedBetix": "Bei Betix seit", "followers": "Follower", "following": "Folge ich", "publishedEvents": "Veröffentlichte Events", "demoEvent": "Demo-Veranstaltung", "concert": "Konzert", "sport": "Sport", "conference": "Konferenz", "training": "Schulung", "cinema": "Kino", "festival": "Festival", "theatre": "Theater", "dance": "Tanz", "exhibition": "Ausstellung", "gala": "Gala", "seminar": "Seminar", "formation": "Kurs"}, "it": {"bio": "Biografia", "editBio": "Modifica biografia", "saveBio": "Salva biografia", "bioPlaceholder": "Racconta qualcosa di te...", "joinedBetix": "Iscritto a Betix", "followers": "Follower", "following": "Seguiti", "publishedEvents": "Eventi pubblicati", "demoEvent": "Evento demo", "concert": "Concerto", "sport": "Sport", "conference": "Conferenza", "training": "Formazione", "cinema": "Cinema", "festival": "Festival", "theatre": "Teatro", "dance": "Danza", "exhibition": "Mostra", "gala": "Gala", "seminar": "Seminario", "formation": "Corso"}, "id": {"bio": "Bio", "editBio": "Edit bio", "saveBio": "Simpan bio", "bioPlaceholder": "Ceritakan tentang diri Anda...", "joinedBetix": "Bergabung dengan Betix", "followers": "Pengikut", "following": "Mengikuti", "publishedEvents": "Acara yang diterbitkan", "demoEvent": "Acara Demo", "concert": "Konser", "sport": "Olahraga", "conference": "Konferensi", "training": "Pelatihan", "cinema": "Film", "festival": "Festival", "theatre": "Teater", "dance": "Tari", "exhibition": "Pameran", "gala": "Gala", "seminar": "Seminar", "formation": "Kursus"}, "zh": {"bio": "个人简介", "editBio": "编辑简介", "saveBio": "保存简介", "bioPlaceholder": "介绍一下你自己...", "joinedBetix": "加入 Betix 时间", "followers": "粉丝", "following": "关注", "publishedEvents": "已发布活动", "demoEvent": "演示活动", "concert": "音乐会", "sport": "体育", "conference": "会议", "training": "培训", "cinema": "电影", "festival": "节日", "theatre": "戏剧", "dance": "舞蹈", "exhibition": "展览", "gala": "晚会", "seminar": "研讨会", "formation": "课程"}, "ja": {"bio": "自己紹介", "editBio": "自己紹介を編集", "saveBio": "自己紹介を保存", "bioPlaceholder": "あなたについて紹介してください...", "joinedBetix": "Betix参加日", "followers": "フォロワー", "following": "フォロー中", "publishedEvents": "公開したイベント", "demoEvent": "デモイベント", "concert": "コンサート", "sport": "スポーツ", "conference": "会議", "training": "トレーニング", "cinema": "映画", "festival": "フェスティバル", "theatre": "演劇", "dance": "ダンス", "exhibition": "展示会", "gala": "ガラ", "seminar": "セミナー", "formation": "講座"}, "ko": {"bio": "소개", "editBio": "소개 수정", "saveBio": "소개 저장", "bioPlaceholder": "자신을 소개해 주세요...", "joinedBetix": "Betix 가입일", "followers": "팔로워", "following": "팔로잉", "publishedEvents": "게시한 이벤트", "demoEvent": "데모 이벤트", "concert": "콘서트", "sport": "스포츠", "conference": "컨퍼런스", "training": "교육", "cinema": "영화", "festival": "축제", "theatre": "연극", "dance": "댄스", "exhibition": "전시회", "gala": "갈라", "seminar": "세미나", "formation": "강좌"}, "ru": {"bio": "О себе", "editBio": "Изменить описание", "saveBio": "Сохранить описание", "bioPlaceholder": "Расскажите о себе...", "joinedBetix": "Дата регистрации в Betix", "followers": "Подписчики", "following": "Подписки", "publishedEvents": "Опубликованные события", "demoEvent": "Демо-событие", "concert": "Концерт", "sport": "Спорт", "conference": "Конференция", "training": "Обучение", "cinema": "Кино", "festival": "Фестиваль", "theatre": "Театр", "dance": "Танцы", "exhibition": "Выставка", "gala": "Гала", "seminar": "Семинар", "formation": "Курс"}, "ar": {"bio": "نبذة شخصية", "editBio": "تعديل النبذة", "saveBio": "حفظ النبذة", "bioPlaceholder": "عرّف الآخرين بنفسك...", "joinedBetix": "تاريخ الانضمام إلى Betix", "followers": "المتابعون", "following": "المتابَعون", "publishedEvents": "الفعاليات المنشورة", "demoEvent": "فعالية تجريبية", "concert": "حفلة موسيقية", "sport": "رياضة", "conference": "مؤتمر", "training": "تدريب", "cinema": "سينما", "festival": "مهرجان", "theatre": "مسرح", "dance": "رقص", "exhibition": "معرض", "gala": "حفل", "seminar": "ندوة", "formation": "دورة"}, "hi": {"bio": "परिचय", "editBio": "परिचय संपादित करें", "saveBio": "परिचय सहेजें", "bioPlaceholder": "अपने बारे में बताएं...", "joinedBetix": "Betix से जुड़ने की तारीख", "followers": "फ़ॉलोअर्स", "following": "फ़ॉलो कर रहे हैं", "publishedEvents": "प्रकाशित कार्यक्रम", "demoEvent": "डेमो इवेंट", "concert": "संगीत कार्यक्रम", "sport": "खेल", "conference": "सम्मेलन", "training": "प्रशिक्षण", "cinema": "सिनेमा", "festival": "महोत्सव", "theatre": "रंगमंच", "dance": "नृत्य", "exhibition": "प्रदर्शनी", "gala": "गाला", "seminar": "सेमिनार", "formation": "कोर्स"}};
Object.keys(betixLocaleCompletion).forEach(lang => { betixExtraTranslations[lang] = Object.assign({}, betixExtraTranslations[lang] || {}, betixLocaleCompletion[lang]); });

// Betix UI completion: labels used by the home feed and digital profile.
const betixUiCompletion = {
 en:{digitalProfile:'Digital profile',dateTbd:'Date to be announced',timeTbd:'Time to be announced',hour:'Hour',hours:'Hours',day:'Day',days:'Days',week:'Week',weeks:'Weeks',month:'Month',months:'Months',year:'Year',years:'Years',eventEnded:'Event ended',soldOut:'Sold out',shareEvent:'Share event'},
 fr:{digitalProfile:'Profil numérique',dateTbd:'Date à confirmer',timeTbd:'Heure à confirmer',hour:'Heure',hours:'Heures',day:'Jour',days:'Jours',week:'Semaine',weeks:'Semaines',month:'Mois',months:'Mois',year:'An',years:'Ans',eventEnded:'Événement terminé',soldOut:'Complet',shareEvent:'Partager l’événement',menu:'Menu'},
 es:{digitalProfile:'Perfil digital',dateTbd:'Fecha por confirmar',timeTbd:'Hora por confirmar',hour:'Hora',hours:'Horas',day:'Día',days:'Días',week:'Semana',weeks:'Semanas',month:'Mes',months:'Meses',year:'Año',years:'Años',eventEnded:'Evento finalizado',soldOut:'Agotado',shareEvent:'Compartir evento'},
 pt:{digitalProfile:'Perfil digital',dateTbd:'Data a confirmar',timeTbd:'Hora a confirmar',hour:'Hora',hours:'Horas',day:'Dia',days:'Dias',week:'Semana',weeks:'Semanas',month:'Mês',months:'Meses',year:'Ano',years:'Anos',eventEnded:'Evento encerrado',soldOut:'Esgotado',shareEvent:'Partilhar evento'},
 de:{digitalProfile:'Digitales Profil',dateTbd:'Datum folgt',timeTbd:'Uhrzeit folgt',hour:'Stunde',hours:'Stunden',day:'Tag',days:'Tage',week:'Woche',weeks:'Wochen',month:'Monat',months:'Monate',year:'Jahr',years:'Jahre',eventEnded:'Veranstaltung beendet',soldOut:'Ausverkauft',shareEvent:'Veranstaltung teilen'},
 it:{digitalProfile:'Profilo digitale',dateTbd:'Data da definire',timeTbd:'Ora da definire',hour:'Ora',hours:'Ore',day:'Giorno',days:'Giorni',week:'Settimana',weeks:'Settimane',month:'Mese',months:'Mesi',year:'Anno',years:'Anni',eventEnded:'Evento terminato',soldOut:'Esaurito',shareEvent:'Condividi evento'},
 id:{digitalProfile:'Profil digital',dateTbd:'Tanggal belum ditentukan',timeTbd:'Waktu belum ditentukan',hour:'Jam',hours:'Jam',day:'Hari',days:'Hari',week:'Minggu',weeks:'Minggu',month:'Bulan',months:'Bulan',year:'Tahun',years:'Tahun',eventEnded:'Acara berakhir',soldOut:'Habis',shareEvent:'Bagikan acara'},
 zh:{digitalProfile:'数字个人资料',dateTbd:'日期待定',timeTbd:'时间待定',hour:'小时',hours:'小时',day:'天',days:'天',week:'周',weeks:'周',month:'月',months:'月',year:'年',years:'年',eventEnded:'活动已结束',soldOut:'已售罄',shareEvent:'分享活动'},
 ja:{digitalProfile:'デジタルプロフィール',dateTbd:'日程未定',timeTbd:'時間未定',hour:'時間',hours:'時間',day:'日',days:'日',week:'週',weeks:'週',month:'か月',months:'か月',year:'年',years:'年',eventEnded:'イベント終了',soldOut:'売り切れ',shareEvent:'イベントを共有'},
 ko:{digitalProfile:'디지털 프로필',dateTbd:'날짜 미정',timeTbd:'시간 미정',hour:'시간',hours:'시간',day:'일',days:'일',week:'주',weeks:'주',month:'개월',months:'개월',year:'년',years:'년',eventEnded:'행사 종료',soldOut:'매진',shareEvent:'이벤트 공유'},
 ru:{digitalProfile:'Цифровой профиль',dateTbd:'Дата уточняется',timeTbd:'Время уточняется',hour:'Час',hours:'Часы',day:'День',days:'Дни',week:'Неделя',weeks:'Недели',month:'Месяц',months:'Месяцы',year:'Год',years:'Годы',eventEnded:'Мероприятие завершено',soldOut:'Билеты закончились',shareEvent:'Поделиться событием'},
 ar:{digitalProfile:'الملف الرقمي',dateTbd:'التاريخ سيحدد لاحقاً',timeTbd:'الوقت سيحدد لاحقاً',hour:'ساعة',hours:'ساعات',day:'يوم',days:'أيام',week:'أسبوع',weeks:'أسابيع',month:'شهر',months:'أشهر',year:'سنة',years:'سنوات',eventEnded:'انتهى الحدث',soldOut:'نفدت التذاكر',shareEvent:'مشاركة الحدث'},
 hi:{digitalProfile:'डिजिटल प्रोफ़ाइल',dateTbd:'तारीख की पुष्टि होगी',timeTbd:'समय की पुष्टि होगी',hour:'घंटा',hours:'घंटे',day:'दिन',days:'दिन',week:'सप्ताह',weeks:'सप्ताह',month:'महीना',months:'महीने',year:'वर्ष',years:'वर्ष',eventEnded:'कार्यक्रम समाप्त',soldOut:'टिकट समाप्त',shareEvent:'कार्यक्रम साझा करें'}
};
Object.keys(betixUiCompletion).forEach(lang => {
  betixExtraTranslations[lang] = Object.assign({}, betixExtraTranslations[lang] || {}, betixUiCompletion[lang]);
});



// Betix multilingual labels for event cards and purchase confirmation.
const betixPurchaseTranslations = {
  en: {viewPublication:'View event', publishShort: 'Publish', ticketsLabel: 'Tickets', priceLabel: 'Price', purchaseConfirmed: 'Purchase confirmed!', purchaseCongratsQty: 'Congratulations! You purchased {qty} ticket(s) for "{event}".', ticketAvailableShort: 'Your ticket is available in My Tickets.', eventLabel: 'Event', typeLabel: 'Type', dateLabel: 'Date', locationLabel: 'Location', countryLabel: 'Country', quantityLabel: 'Quantity', totalPaidLabel: 'Total paid', referenceLabel: 'Reference', backHome: 'Back to Home', viewMyTicket: 'View My Ticket', purchaseSuccessful: 'Purchase successful!', purchaseToast: 'Check your tickets in My Tickets.'},
  fr: {viewPublication:'Voir la publication', publishShort: 'Publier', ticketsLabel: 'Billets', priceLabel: 'Prix', purchaseConfirmed: 'Achat confirmé !', purchaseCongratsQty: 'Félicitations ! Vous avez acheté {qty} billet(s) pour « {event} ».', ticketAvailableShort: 'Votre billet est disponible dans Mes tickets.', eventLabel: 'Événement', typeLabel: 'Type', dateLabel: 'Date', locationLabel: 'Lieu', countryLabel: 'Pays', quantityLabel: 'Quantité', totalPaidLabel: 'Total payé', referenceLabel: 'Référence', backHome: 'Retour à l’accueil', viewMyTicket: 'Voir mon ticket', purchaseSuccessful: 'Achat réussi !', purchaseToast: 'Consultez vos billets dans Mes tickets.'},
  es: {viewPublication:'Ver publicación', publishShort: 'Publicar', ticketsLabel: 'Entradas', priceLabel: 'Precio', purchaseConfirmed: '¡Compra confirmada!', purchaseCongratsQty: '¡Felicidades! Has comprado {qty} entrada(s) para «{event}».', ticketAvailableShort: 'Tu entrada está disponible en Mis entradas.', eventLabel: 'Evento', typeLabel: 'Tipo', dateLabel: 'Fecha', locationLabel: 'Lugar', countryLabel: 'País', quantityLabel: 'Cantidad', totalPaidLabel: 'Total pagado', referenceLabel: 'Referencia', backHome: 'Volver al inicio', viewMyTicket: 'Ver mi entrada', purchaseSuccessful: '¡Compra realizada!', purchaseToast: 'Consulta tus entradas en Mis entradas.'},
  pt: {viewPublication:'Ver publicação', publishShort: 'Publicar', ticketsLabel: 'Bilhetes', priceLabel: 'Preço', purchaseConfirmed: 'Compra confirmada!', purchaseCongratsQty: 'Parabéns! Comprou {qty} bilhete(s) para «{event}».', ticketAvailableShort: 'O seu bilhete está disponível em Os meus bilhetes.', eventLabel: 'Evento', typeLabel: 'Tipo', dateLabel: 'Data', locationLabel: 'Local', countryLabel: 'País', quantityLabel: 'Quantidade', totalPaidLabel: 'Total pago', referenceLabel: 'Referência', backHome: 'Voltar ao início', viewMyTicket: 'Ver o meu bilhete', purchaseSuccessful: 'Compra efetuada!', purchaseToast: 'Consulte os seus bilhetes em Os meus bilhetes.'},
  de: {viewPublication:'Veranstaltung ansehen', publishShort: 'Veröffentlichen', ticketsLabel: 'Tickets', priceLabel: 'Preis', purchaseConfirmed: 'Kauf bestätigt!', purchaseCongratsQty: 'Glückwunsch! Sie haben {qty} Ticket(s) für „{event}“ gekauft.', ticketAvailableShort: 'Ihr Ticket ist unter Meine Tickets verfügbar.', eventLabel: 'Veranstaltung', typeLabel: 'Typ', dateLabel: 'Datum', locationLabel: 'Ort', countryLabel: 'Land', quantityLabel: 'Anzahl', totalPaidLabel: 'Gesamt bezahlt', referenceLabel: 'Referenz', backHome: 'Zur Startseite', viewMyTicket: 'Mein Ticket ansehen', purchaseSuccessful: 'Kauf erfolgreich!', purchaseToast: 'Ihre Tickets finden Sie unter Meine Tickets.'},
  it: {viewPublication:'Vedi evento', publishShort: 'Pubblica', ticketsLabel: 'Biglietti', priceLabel: 'Prezzo', purchaseConfirmed: 'Acquisto confermato!', purchaseCongratsQty: 'Congratulazioni! Hai acquistato {qty} biglietto/i per «{event}».', ticketAvailableShort: 'Il biglietto è disponibile in I miei biglietti.', eventLabel: 'Evento', typeLabel: 'Tipo', dateLabel: 'Data', locationLabel: 'Luogo', countryLabel: 'Paese', quantityLabel: 'Quantità', totalPaidLabel: 'Totale pagato', referenceLabel: 'Riferimento', backHome: 'Torna alla home', viewMyTicket: 'Visualizza il mio biglietto', purchaseSuccessful: 'Acquisto riuscito!', purchaseToast: 'Controlla i biglietti in I miei biglietti.'},
  id: {viewPublication:'Lihat acara', publishShort: 'Terbitkan', ticketsLabel: 'Tiket', priceLabel: 'Harga', purchaseConfirmed: 'Pembelian dikonfirmasi!', purchaseCongratsQty: 'Selamat! Anda membeli {qty} tiket untuk "{event}".', ticketAvailableShort: 'Tiket Anda tersedia di Tiket Saya.', eventLabel: 'Acara', typeLabel: 'Jenis', dateLabel: 'Tanggal', locationLabel: 'Lokasi', countryLabel: 'Negara', quantityLabel: 'Jumlah', totalPaidLabel: 'Total dibayar', referenceLabel: 'Referensi', backHome: 'Kembali ke Beranda', viewMyTicket: 'Lihat Tiket Saya', purchaseSuccessful: 'Pembelian berhasil!', purchaseToast: 'Periksa tiket Anda di Tiket Saya.'},
  zh: {viewPublication:'查看活动', publishShort: '发布', ticketsLabel: '门票', priceLabel: '价格', purchaseConfirmed: '购买成功！', purchaseCongratsQty: '恭喜！您已购买“{event}”的 {qty} 张门票。', ticketAvailableShort: '您的门票可在“我的门票”中查看。', eventLabel: '活动', typeLabel: '类型', dateLabel: '日期', locationLabel: '地点', countryLabel: '国家', quantityLabel: '数量', totalPaidLabel: '已支付总额', referenceLabel: '参考编号', backHome: '返回首页', viewMyTicket: '查看我的门票', purchaseSuccessful: '购买成功！', purchaseToast: '请在“我的门票”中查看。'},
  ja: {viewPublication:'イベントを見る', publishShort: '公開', ticketsLabel: 'チケット', priceLabel: '価格', purchaseConfirmed: '購入が完了しました！', purchaseCongratsQty: 'おめでとうございます。「{event}」のチケットを {qty} 枚購入しました。', ticketAvailableShort: 'チケットは「マイチケット」から確認できます。', eventLabel: 'イベント', typeLabel: '種類', dateLabel: '日付', locationLabel: '場所', countryLabel: '国', quantityLabel: '枚数', totalPaidLabel: '支払合計', referenceLabel: '参照番号', backHome: 'ホームに戻る', viewMyTicket: 'チケットを見る', purchaseSuccessful: '購入成功！', purchaseToast: '「マイチケット」でご確認ください。'},
  ko: {viewPublication:'이벤트 보기', publishShort: '게시', ticketsLabel: '티켓', priceLabel: '가격', purchaseConfirmed: '구매가 완료되었습니다!', purchaseCongratsQty: '축하합니다! “{event}” 티켓 {qty}장을 구매했습니다.', ticketAvailableShort: '티켓은 내 티켓에서 확인할 수 있습니다.', eventLabel: '이벤트', typeLabel: '종류', dateLabel: '날짜', locationLabel: '장소', countryLabel: '국가', quantityLabel: '수량', totalPaidLabel: '결제 금액', referenceLabel: '참조 번호', backHome: '홈으로 돌아가기', viewMyTicket: '내 티켓 보기', purchaseSuccessful: '구매 성공!', purchaseToast: '내 티켓에서 확인하세요.'},
  ru: {viewPublication:'Посмотреть событие', publishShort: 'Опубликовать', ticketsLabel: 'Билеты', priceLabel: 'Цена', purchaseConfirmed: 'Покупка подтверждена!', purchaseCongratsQty: 'Поздравляем! Вы купили билетов: {qty} на событие «{event}».', ticketAvailableShort: 'Билет доступен в разделе «Мои билеты».', eventLabel: 'Событие', typeLabel: 'Тип', dateLabel: 'Дата', locationLabel: 'Место', countryLabel: 'Страна', quantityLabel: 'Количество', totalPaidLabel: 'Оплачено', referenceLabel: 'Номер', backHome: 'На главную', viewMyTicket: 'Посмотреть билет', purchaseSuccessful: 'Покупка успешна!', purchaseToast: 'Проверьте билеты в разделе «Мои билеты».'},
  ar: {viewPublication:'عرض الفعالية', publishShort: 'نشر', ticketsLabel: 'التذاكر', priceLabel: 'السعر', purchaseConfirmed: 'تم تأكيد الشراء!', purchaseCongratsQty: 'تهانينا! اشتريت {qty} تذكرة لفعالية «{event}».', ticketAvailableShort: 'تذكرتك متاحة في قسم تذاكري.', eventLabel: 'الفعالية', typeLabel: 'النوع', dateLabel: 'التاريخ', locationLabel: 'الموقع', countryLabel: 'البلد', quantityLabel: 'الكمية', totalPaidLabel: 'إجمالي المدفوع', referenceLabel: 'المرجع', backHome: 'العودة إلى الرئيسية', viewMyTicket: 'عرض تذكرتي', purchaseSuccessful: 'تم الشراء بنجاح!', purchaseToast: 'تحقق من تذاكرك في قسم تذاكري.'},
  hi: {viewPublication:'कार्यक्रम देखें', publishShort: 'प्रकाशित करें', ticketsLabel: 'टिकट', priceLabel: 'कीमत', purchaseConfirmed: 'खरीद की पुष्टि हुई!', purchaseCongratsQty: 'बधाई हो! आपने “{event}” के लिए {qty} टिकट खरीदे।', ticketAvailableShort: 'आपका टिकट मेरे टिकट में उपलब्ध है।', eventLabel: 'कार्यक्रम', typeLabel: 'प्रकार', dateLabel: 'तारीख', locationLabel: 'स्थान', countryLabel: 'देश', quantityLabel: 'मात्रा', totalPaidLabel: 'कुल भुगतान', referenceLabel: 'संदर्भ', backHome: 'होम पर वापस जाएँ', viewMyTicket: 'मेरा टिकट देखें', purchaseSuccessful: 'खरीद सफल!', purchaseToast: 'मेरे टिकट में अपने टिकट देखें।'},
};
// Complete the labels used by event cards and the side menu in every supported locale.
const betixNavigationTranslations = {
 en:{price:'Price',tickets:'Tickets',myEvents:'My Events',profile:'Profile',settings:'Settings',myTickets:'My Tickets',ticketHistory:'Ticket History',scanTicket:'Scan Ticket',faq:'FAQ',whitepaper:'Whitepaper',disconnect:'Disconnect'},
 fr:{price:'Prix',tickets:'Billets',myEvents:'Mes événements',profile:'Profil',settings:'Paramètres',myTickets:'Mes tickets',ticketHistory:'Historique des tickets',scanTicket:'Scanner un ticket',faq:'FAQ',whitepaper:'Livre blanc',disconnect:'Déconnecter'},
 es:{price:'Precio',tickets:'Entradas',myEvents:'Mis eventos',profile:'Perfil',settings:'Configuración',myTickets:'Mis entradas',ticketHistory:'Historial de entradas',scanTicket:'Escanear entrada',faq:'Preguntas frecuentes',whitepaper:'Libro blanco',disconnect:'Desconectar'},
 pt:{price:'Preço',tickets:'Bilhetes',myEvents:'Os meus eventos',profile:'Perfil',settings:'Definições',myTickets:'Os meus bilhetes',ticketHistory:'Histórico de bilhetes',scanTicket:'Ler bilhete',faq:'Perguntas frequentes',whitepaper:'Livro branco',disconnect:'Desconectar'},
 de:{price:'Preis',tickets:'Tickets',myEvents:'Meine Veranstaltungen',profile:'Profil',settings:'Einstellungen',myTickets:'Meine Tickets',ticketHistory:'Ticketverlauf',scanTicket:'Ticket scannen',faq:'Häufige Fragen',whitepaper:'Whitepaper',disconnect:'Trennen'},
 it:{price:'Prezzo',tickets:'Biglietti',myEvents:'I miei eventi',profile:'Profilo',settings:'Impostazioni',myTickets:'I miei biglietti',ticketHistory:'Cronologia biglietti',scanTicket:'Scansiona biglietto',faq:'Domande frequenti',whitepaper:'Whitepaper',disconnect:'Disconnetti'},
 id:{price:'Harga',tickets:'Tiket',myEvents:'Acara Saya',profile:'Profil',settings:'Pengaturan',myTickets:'Tiket Saya',ticketHistory:'Riwayat Tiket',scanTicket:'Pindai Tiket',faq:'FAQ',whitepaper:'Whitepaper',disconnect:'Putuskan koneksi'},
 zh:{price:'价格',tickets:'门票',myEvents:'我的活动',profile:'个人资料',settings:'设置',myTickets:'我的门票',ticketHistory:'门票记录',scanTicket:'扫描门票',faq:'常见问题',whitepaper:'白皮书',disconnect:'断开连接'},
 ja:{price:'価格',tickets:'チケット',myEvents:'マイイベント',profile:'プロフィール',settings:'設定',myTickets:'マイチケット',ticketHistory:'チケット履歴',scanTicket:'チケットをスキャン',faq:'よくある質問',whitepaper:'ホワイトペーパー',disconnect:'接続を解除'},
 ko:{price:'가격',tickets:'티켓',myEvents:'내 이벤트',profile:'프로필',settings:'설정',myTickets:'내 티켓',ticketHistory:'티켓 기록',scanTicket:'티켓 스캔',faq:'자주 묻는 질문',whitepaper:'백서',disconnect:'연결 해제'},
 ru:{price:'Цена',tickets:'Билеты',myEvents:'Мои события',profile:'Профиль',settings:'Настройки',myTickets:'Мои билеты',ticketHistory:'История билетов',scanTicket:'Сканировать билет',faq:'Частые вопросы',whitepaper:'Документ Whitepaper',disconnect:'Отключиться'},
 ar:{price:'السعر',tickets:'التذاكر',myEvents:'فعالياتي',profile:'الملف الشخصي',settings:'الإعدادات',myTickets:'تذاكري',ticketHistory:'سجل التذاكر',scanTicket:'مسح التذكرة',faq:'الأسئلة الشائعة',whitepaper:'الورقة البيضاء',disconnect:'قطع الاتصال'},
 hi:{price:'कीमत',tickets:'टिकट',myEvents:'मेरे कार्यक्रम',profile:'प्रोफ़ाइल',settings:'सेटिंग्स',myTickets:'मेरे टिकट',ticketHistory:'टिकट इतिहास',scanTicket:'टिकट स्कैन करें',faq:'अक्सर पूछे जाने वाले प्रश्न',whitepaper:'व्हाइटपेपर',disconnect:'डिस्कनेक्ट'}
};
Object.keys(betixNavigationTranslations).forEach(lang => {
  betixExtraTranslations[lang] = Object.assign({}, betixExtraTranslations[lang] || {}, betixNavigationTranslations[lang]);
});

Object.keys(betixPurchaseTranslations).forEach(lang => { betixExtraTranslations[lang] = Object.assign({}, betixExtraTranslations[lang] || {}, betixPurchaseTranslations[lang]); });

// Scanner success and organizer check-in history translations.
const betixScanUiTranslations = {
  en:{scanSuccessTitle:'Ticket approved',scanDuplicateTitle:'Ticket already used',scanHistoryTitle:'Verified attendees',scanHistoryLoading:'Loading check-in history…',scanHistoryEmpty:'No tickets have been checked in for your events yet.',scanVerifiedAt:'Checked in',scanAttendee:'Attendee',scanEvent:'Event',scanUsedBadge:'USED'},
  fr:{scanSuccessTitle:'Billet validé',scanDuplicateTitle:'Billet déjà utilisé',scanHistoryTitle:'Participants vérifiés',scanHistoryLoading:'Chargement de l’historique…',scanHistoryEmpty:'Aucun billet vérifié pour vos événements pour le moment.',scanVerifiedAt:'Contrôlé le',scanAttendee:'Participant',scanEvent:'Événement',scanUsedBadge:'UTILISÉ'},
  es:{scanSuccessTitle:'Entrada aprobada',scanDuplicateTitle:'Entrada ya utilizada',scanHistoryTitle:'Asistentes verificados',scanHistoryLoading:'Cargando historial…',scanHistoryEmpty:'Todavía no se han validado entradas para tus eventos.',scanVerifiedAt:'Validado el',scanAttendee:'Asistente',scanEvent:'Evento',scanUsedBadge:'USADA'},
  pt:{scanSuccessTitle:'Bilhete aprovado',scanDuplicateTitle:'Bilhete já utilizado',scanHistoryTitle:'Participantes verificados',scanHistoryLoading:'A carregar histórico…',scanHistoryEmpty:'Ainda não há bilhetes verificados nos seus eventos.',scanVerifiedAt:'Validado em',scanAttendee:'Participante',scanEvent:'Evento',scanUsedBadge:'UTILIZADO'},
  de:{scanSuccessTitle:'Ticket bestätigt',scanDuplicateTitle:'Ticket bereits verwendet',scanHistoryTitle:'Verifizierte Teilnehmer',scanHistoryLoading:'Verlauf wird geladen…',scanHistoryEmpty:'Für Ihre Veranstaltungen wurden noch keine Tickets geprüft.',scanVerifiedAt:'Geprüft am',scanAttendee:'Teilnehmer',scanEvent:'Veranstaltung',scanUsedBadge:'VERWENDET'},
  it:{scanSuccessTitle:'Biglietto approvato',scanDuplicateTitle:'Biglietto già utilizzato',scanHistoryTitle:'Partecipanti verificati',scanHistoryLoading:'Caricamento cronologia…',scanHistoryEmpty:'Non ci sono ancora biglietti verificati per i tuoi eventi.',scanVerifiedAt:'Verificato il',scanAttendee:'Partecipante',scanEvent:'Evento',scanUsedBadge:'UTILIZZATO'},
  id:{scanSuccessTitle:'Tiket disetujui',scanDuplicateTitle:'Tiket sudah digunakan',scanHistoryTitle:'Peserta terverifikasi',scanHistoryLoading:'Memuat riwayat…',scanHistoryEmpty:'Belum ada tiket yang diperiksa untuk acara Anda.',scanVerifiedAt:'Diperiksa pada',scanAttendee:'Peserta',scanEvent:'Acara',scanUsedBadge:'DIGUNAKAN'},
  zh:{scanSuccessTitle:'门票验证通过',scanDuplicateTitle:'门票已使用',scanHistoryTitle:'已验证参与者',scanHistoryLoading:'正在加载记录…',scanHistoryEmpty:'您的活动尚无已验证门票。',scanVerifiedAt:'验证时间',scanAttendee:'参与者',scanEvent:'活动',scanUsedBadge:'已使用'},
  ja:{scanSuccessTitle:'チケット確認済み',scanDuplicateTitle:'チケットは使用済みです',scanHistoryTitle:'確認済み参加者',scanHistoryLoading:'履歴を読み込み中…',scanHistoryEmpty:'確認済みのチケットはまだありません。',scanVerifiedAt:'確認日時',scanAttendee:'参加者',scanEvent:'イベント',scanUsedBadge:'使用済み'},
  ko:{scanSuccessTitle:'티켓 승인 완료',scanDuplicateTitle:'이미 사용된 티켓',scanHistoryTitle:'확인된 참가자',scanHistoryLoading:'기록을 불러오는 중…',scanHistoryEmpty:'아직 확인된 티켓이 없습니다.',scanVerifiedAt:'확인 시간',scanAttendee:'참가자',scanEvent:'이벤트',scanUsedBadge:'사용됨'},
  ru:{scanSuccessTitle:'Билет подтверждён',scanDuplicateTitle:'Билет уже использован',scanHistoryTitle:'Проверенные участники',scanHistoryLoading:'Загрузка истории…',scanHistoryEmpty:'Проверенных билетов пока нет.',scanVerifiedAt:'Проверен',scanAttendee:'Участник',scanEvent:'Событие',scanUsedBadge:'ИСПОЛЬЗОВАН'},
  ar:{scanSuccessTitle:'تمت الموافقة على التذكرة',scanDuplicateTitle:'التذكرة مستخدمة بالفعل',scanHistoryTitle:'الحضور الذين تم التحقق منهم',scanHistoryLoading:'جارٍ تحميل السجل…',scanHistoryEmpty:'لا توجد تذاكر تم التحقق منها بعد.',scanVerifiedAt:'تم التحقق في',scanAttendee:'الحاضر',scanEvent:'الفعالية',scanUsedBadge:'مستخدمة'},
  hi:{scanSuccessTitle:'टिकट स्वीकृत',scanDuplicateTitle:'टिकट पहले ही इस्तेमाल हो चुका है',scanHistoryTitle:'सत्यापित सहभागी',scanHistoryLoading:'इतिहास लोड हो रहा है…',scanHistoryEmpty:'अभी तक कोई टिकट सत्यापित नहीं हुआ है।',scanVerifiedAt:'सत्यापन समय',scanAttendee:'सहभागी',scanEvent:'कार्यक्रम',scanUsedBadge:'इस्तेमाल किया गया'}
};
Object.keys(betixScanUiTranslations).forEach(lang => {
  betixExtraTranslations[lang] = Object.assign({}, betixExtraTranslations[lang] || {}, betixScanUiTranslations[lang]);
});

// Canonical translation for the final event category: Formation.
// Keep this category distinct from the existing Training category in every locale.
const betixFormationCategoryTranslations = {
  en: 'Education',
  fr: 'Formation',
  es: 'Formación',
  pt: 'Formação',
  de: 'Weiterbildung',
  it: 'Formazione',
  id: 'Pendidikan',
  zh: '教育课程',
  ja: '教育講座',
  ko: '교육 과정',
  ru: 'Образовательная программа',
  ar: 'برنامج تعليمي',
  hi: 'शिक्षा कार्यक्रम'
};
Object.keys(betixFormationCategoryTranslations).forEach(lang => {
  betixExtraTranslations[lang] = Object.assign({}, betixExtraTranslations[lang] || {}, {
    formation: betixFormationCategoryTranslations[lang]
  });
  if (typeof translations !== 'undefined' && translations[lang]) {
    translations[lang].formation = betixFormationCategoryTranslations[lang];
  }
});

const BETIX_SCAN_EN = {
  scanTicket:'Scan Ticket', scanReady:'Start the camera and scan the QR code on the ticket.', scanStarting:'Starting camera…', scanVerifying:'Verifying ticket…',
  scanValid:'Ticket valid — admission approved', scanDuplicate:'Ticket already used — admission denied', scanInvalid:'Invalid ticket — admission denied',
  scanExpired:'Ticket expired or event ended — admission denied', scanUnauthorized:'You are not authorized to validate tickets for this event.',
  scanNotFound:'Ticket not found', scanCameraError:'Unable to start the camera. Check browser permissions or enter the ticket code manually.',
  scanHistoryTitle:'Verified attendees', scanHistoryLoading:'Loading check-in history…', scanHistoryEmpty:'No verified tickets yet.',
  scanAttendee:'Attendee', scanEvent:'Event', scanVerifiedAt:'Verified at', scanUsedBadge:'USED', scanSuccessTitle:'Ticket successfully verified'
};
const BETIX_SCAN_LOCALES = {
 en:{scanTicket:'Scan Ticket',scanAnalyzing:'Analyzing ticket…',scanToday:'Today',scanTotal:'Total scanned',scanValidCount:'Valid',scanQrScanner:'QR Code Scanner',scanReadyLabel:'Ready',scanStartCamera:'Start camera',scanEnterCode:'Enter code',scanTicketCode:'Ticket code (QR Code ID)',scanVerify:'Verify',scanClose:'Close',scanAgain:'Scan again',scanHistoryTitle:'Scan History',scanHistorySubtitle:'Recently checked-in attendees',scanRefresh:'Refresh',scanHistoryLoading:'Loading scan history…',scanHistoryEmpty:'No scanned attendees yet.',scanSuccessTitle:'Valid ticket',scanDuplicateTitle:'Ticket already used',scanInvalidTitle:'Invalid ticket',scanVerifiedAt:'Scanned at',scanAttendee:'Attendee',scanEvent:'Event',scanUsedBadge:'USED',scanStatusValid:'VALID',scanStatusUsed:'ALREADY USED',scanStatusInvalid:'INVALID',scanAnalyzingStatus:'Verifying ticket…',scanAccessGranted:'Access granted',scanAdmissionDenied:'Admission denied — this ticket has already been used.',scanSignInRequired:scanEnglish('scanSignInRequired')},
 fr:{scanTicket:'Scanner les billets',scanAnalyzing:'Analyse du billet…',scanToday:'Aujourd’hui',scanTotal:'Total scanné',scanValidCount:'Valides',scanQrScanner:'Lecteur de QR code',scanReadyLabel:'Prêt',scanStartCamera:'Démarrer la caméra',scanEnterCode:'Saisir un code',scanTicketCode:'Code du billet (QR Code)',scanVerify:'Vérifier',scanClose:'Fermer',scanAgain:'Scanner à nouveau',scanHistoryTitle:'Historique des scans',scanHistorySubtitle:'Participants récemment contrôlés',scanRefresh:'Actualiser',scanHistoryLoading:'Chargement de l’historique…',scanHistoryEmpty:'Aucun participant scanné pour le moment.',scanSuccessTitle:'Billet valide',scanDuplicateTitle:'Billet déjà utilisé',scanInvalidTitle:'Billet invalide',scanVerifiedAt:'Scanné le',scanAttendee:'Participant',scanEvent:'Événement',scanUsedBadge:'UTILISÉ',scanStatusValid:'VALIDE',scanStatusUsed:'DÉJÀ UTILISÉ',scanStatusInvalid:'INVALIDE',scanAnalyzingStatus:'Vérification du billet…',scanAccessGranted:'Accès autorisé',scanAdmissionDenied:'Accès refusé — ce billet a déjà été utilisé.',scanSignInRequired:'Connectez-vous avec Pi pour consulter l’historique.'},
 es:{scanTicket:'Escanear entradas',scanAnalyzing:'Analizando entrada…',scanToday:'Hoy',scanTotal:'Total escaneado',scanValidCount:'Válidas',scanQrScanner:'Lector de códigos QR',scanReadyLabel:'Listo',scanStartCamera:'Iniciar cámara',scanEnterCode:'Introducir código',scanTicketCode:'Código de entrada (QR)',scanVerify:'Verificar',scanClose:'Cerrar',scanAgain:'Escanear de nuevo',scanHistoryTitle:'Historial de escaneos',scanHistorySubtitle:'Asistentes registrados recientemente',scanRefresh:'Actualizar',scanHistoryLoading:'Cargando historial…',scanHistoryEmpty:'Aún no hay asistentes escaneados.',scanSuccessTitle:'Entrada válida',scanDuplicateTitle:'Entrada ya utilizada',scanInvalidTitle:'Entrada no válida',scanVerifiedAt:'Escaneada el',scanAttendee:'Asistente',scanEvent:'Evento',scanUsedBadge:'USADA',scanStatusValid:'VÁLIDA',scanStatusUsed:'YA UTILIZADA',scanStatusInvalid:'NO VÁLIDA',scanAnalyzingStatus:'Verificando entrada…',scanAccessGranted:'Acceso permitido',scanAdmissionDenied:'Acceso denegado: esta entrada ya se ha utilizado.',scanSignInRequired:'Inicia sesión con Pi para ver el historial.'},
 pt:{scanTicket:'Ler bilhetes',scanAnalyzing:'A analisar bilhete…',scanToday:'Hoje',scanTotal:'Total digitalizado',scanValidCount:'Válidos',scanQrScanner:'Leitor de código QR',scanReadyLabel:'Pronto',scanStartCamera:'Iniciar câmara',scanEnterCode:'Introduzir código',scanTicketCode:'Código do bilhete (QR)',scanVerify:'Verificar',scanClose:'Fechar',scanAgain:'Ler novamente',scanHistoryTitle:'Histórico de leituras',scanHistorySubtitle:'Participantes verificados recentemente',scanRefresh:'Atualizar',scanHistoryLoading:'A carregar histórico…',scanHistoryEmpty:'Ainda não existem participantes verificados.',scanSuccessTitle:'Bilhete válido',scanDuplicateTitle:'Bilhete já utilizado',scanInvalidTitle:'Bilhete inválido',scanVerifiedAt:'Lido em',scanAttendee:'Participante',scanEvent:'Evento',scanUsedBadge:'UTILIZADO',scanStatusValid:'VÁLIDO',scanStatusUsed:'JÁ UTILIZADO',scanStatusInvalid:'INVÁLIDO',scanAnalyzingStatus:'A verificar bilhete…',scanAccessGranted:'Acesso autorizado',scanAdmissionDenied:'Acesso recusado — este bilhete já foi utilizado.',scanSignInRequired:'Inicie sessão com Pi para consultar o histórico.'},
 de:{scanTicket:'Tickets scannen',scanAnalyzing:'Ticket wird analysiert…',scanToday:'Heute',scanTotal:'Insgesamt gescannt',scanValidCount:'Gültig',scanQrScanner:'QR-Code-Scanner',scanReadyLabel:'Bereit',scanStartCamera:'Kamera starten',scanEnterCode:'Code eingeben',scanTicketCode:'Ticketcode (QR-Code)',scanVerify:'Prüfen',scanClose:'Schließen',scanAgain:'Erneut scannen',scanHistoryTitle:'Scan-Verlauf',scanHistorySubtitle:'Zuletzt eingecheckte Teilnehmer',scanRefresh:'Aktualisieren',scanHistoryLoading:'Scan-Verlauf wird geladen…',scanHistoryEmpty:'Noch keine Teilnehmer gescannt.',scanSuccessTitle:'Ticket gültig',scanDuplicateTitle:'Ticket bereits verwendet',scanInvalidTitle:'Ungültiges Ticket',scanVerifiedAt:'Gescannt am',scanAttendee:'Teilnehmer',scanEvent:'Veranstaltung',scanUsedBadge:'VERWENDET',scanStatusValid:'GÜLTIG',scanStatusUsed:'BEREITS VERWENDET',scanStatusInvalid:'UNGÜLTIG',scanAnalyzingStatus:'Ticket wird überprüft…',scanAccessGranted:'Zutritt erlaubt',scanAdmissionDenied:'Zutritt verweigert — dieses Ticket wurde bereits verwendet.',scanSignInRequired:'Melden Sie sich mit Pi an, um den Scan-Verlauf zu sehen.'},
 it:{scanTicket:'Scansiona biglietti',scanAnalyzing:'Analisi del biglietto…',scanToday:'Oggi',scanTotal:'Totale scansioni',scanValidCount:'Validi',scanQrScanner:'Lettore QR code',scanReadyLabel:'Pronto',scanStartCamera:'Avvia fotocamera',scanEnterCode:'Inserisci codice',scanTicketCode:'Codice biglietto (QR)',scanVerify:'Verifica',scanClose:'Chiudi',scanAgain:'Scansiona di nuovo',scanHistoryTitle:'Cronologia scansioni',scanHistorySubtitle:'Partecipanti registrati di recente',scanRefresh:'Aggiorna',scanHistoryLoading:'Caricamento cronologia…',scanHistoryEmpty:'Nessun partecipante scansionato.',scanSuccessTitle:'Biglietto valido',scanDuplicateTitle:'Biglietto già utilizzato',scanInvalidTitle:'Biglietto non valido',scanVerifiedAt:'Scansionato il',scanAttendee:'Partecipante',scanEvent:'Evento',scanUsedBadge:'UTILIZZATO',scanStatusValid:'VALIDO',scanStatusUsed:'GIÀ UTILIZZATO',scanStatusInvalid:'NON VALIDO',scanAnalyzingStatus:'Verifica biglietto…',scanAccessGranted:'Accesso consentito',scanAdmissionDenied:'Accesso negato — questo biglietto è già stato utilizzato.',scanSignInRequired:'Accedi con Pi per visualizzare la cronologia.'},
 id:{scanTicket:'Pindai Tiket',scanAnalyzing:'Menganalisis tiket…',scanToday:'Hari ini',scanTotal:'Total dipindai',scanValidCount:'Valid',scanQrScanner:'Pemindai Kode QR',scanReadyLabel:'Siap',scanStartCamera:'Mulai kamera',scanEnterCode:'Masukkan kode',scanTicketCode:'Kode tiket (QR)',scanVerify:'Verifikasi',scanClose:'Tutup',scanAgain:'Pindai lagi',scanHistoryTitle:'Riwayat Pemindaian',scanHistorySubtitle:'Peserta yang baru diperiksa',scanRefresh:'Segarkan',scanHistoryLoading:'Memuat riwayat…',scanHistoryEmpty:'Belum ada peserta yang dipindai.',scanSuccessTitle:'Tiket valid',scanDuplicateTitle:'Tiket sudah digunakan',scanInvalidTitle:'Tiket tidak valid',scanVerifiedAt:'Dipindai pada',scanAttendee:'Peserta',scanEvent:'Acara',scanUsedBadge:'DIGUNAKAN',scanStatusValid:'VALID',scanStatusUsed:'SUDAH DIGUNAKAN',scanStatusInvalid:'TIDAK VALID',scanAnalyzingStatus:'Memverifikasi tiket…',scanAccessGranted:'Akses diberikan',scanAdmissionDenied:'Akses ditolak — tiket ini sudah digunakan.',scanSignInRequired:'Masuk dengan Pi untuk melihat riwayat.'},
 zh:{scanTicket:'扫描门票',scanAnalyzing:'正在分析门票…',scanToday:'今天',scanTotal:'扫描总数',scanValidCount:'有效',scanQrScanner:'二维码扫描器',scanReadyLabel:'就绪',scanStartCamera:'启动摄像头',scanEnterCode:'输入代码',scanTicketCode:'门票代码（二维码）',scanVerify:'验证',scanClose:'关闭',scanAgain:'再次扫描',scanHistoryTitle:'扫描记录',scanHistorySubtitle:'最近核验的参加者',scanRefresh:'刷新',scanHistoryLoading:'正在加载扫描记录…',scanHistoryEmpty:'尚无已扫描的参加者。',scanSuccessTitle:'门票有效',scanDuplicateTitle:'门票已使用',scanInvalidTitle:'无效门票',scanVerifiedAt:'扫描时间',scanAttendee:'参加者',scanEvent:'活动',scanUsedBadge:'已使用',scanStatusValid:'有效',scanStatusUsed:'已使用',scanStatusInvalid:'无效',scanAnalyzingStatus:'正在验证门票…',scanAccessGranted:'允许入场',scanAdmissionDenied:'禁止入场 — 此门票已使用。',scanSignInRequired:'请使用 Pi 登录以查看扫描记录。'},
 ja:{scanTicket:'チケットをスキャン',scanAnalyzing:'チケットを解析中…',scanToday:'今日',scanTotal:'スキャン合計',scanValidCount:'有効',scanQrScanner:'QRコードスキャナー',scanReadyLabel:'準備完了',scanStartCamera:'カメラを起動',scanEnterCode:'コードを入力',scanTicketCode:'チケットコード（QR）',scanVerify:'確認',scanClose:'閉じる',scanAgain:'もう一度スキャン',scanHistoryTitle:'スキャン履歴',scanHistorySubtitle:'最近チェックインした参加者',scanRefresh:'更新',scanHistoryLoading:'履歴を読み込み中…',scanHistoryEmpty:'スキャンされた参加者はまだいません。',scanSuccessTitle:'有効なチケット',scanDuplicateTitle:'使用済みチケット',scanInvalidTitle:'無効なチケット',scanVerifiedAt:'スキャン日時',scanAttendee:'参加者',scanEvent:'イベント',scanUsedBadge:'使用済み',scanStatusValid:'有効',scanStatusUsed:'使用済み',scanStatusInvalid:'無効',scanAnalyzingStatus:'チケットを確認中…',scanAccessGranted:'入場できます',scanAdmissionDenied:'入場できません — このチケットは使用済みです。',scanSignInRequired:'Piでログインしてスキャン履歴を表示してください。'},
 ko:{scanTicket:'티켓 스캔',scanAnalyzing:'티켓 분석 중…',scanToday:'오늘',scanTotal:'총 스캔',scanValidCount:'유효',scanQrScanner:'QR 코드 스캐너',scanReadyLabel:'준비됨',scanStartCamera:'카메라 시작',scanEnterCode:'코드 입력',scanTicketCode:'티켓 코드(QR)',scanVerify:'확인',scanClose:'닫기',scanAgain:'다시 스캔',scanHistoryTitle:'스캔 기록',scanHistorySubtitle:'최근 확인된 참석자',scanRefresh:'새로고침',scanHistoryLoading:'스캔 기록 불러오는 중…',scanHistoryEmpty:'아직 스캔된 참석자가 없습니다.',scanSuccessTitle:'유효한 티켓',scanDuplicateTitle:'이미 사용된 티켓',scanInvalidTitle:'유효하지 않은 티켓',scanVerifiedAt:'스캔 시간',scanAttendee:'참석자',scanEvent:'이벤트',scanUsedBadge:'사용됨',scanStatusValid:'유효',scanStatusUsed:'이미 사용됨',scanStatusInvalid:'무효',scanAnalyzingStatus:'티켓 확인 중…',scanAccessGranted:'입장 승인',scanAdmissionDenied:'입장 거부 — 이미 사용된 티켓입니다.',scanSignInRequired:'Pi에 로그인하여 스캔 기록을 확인하세요.'},
 ru:{scanTicket:'Сканировать билеты',scanAnalyzing:'Анализ билета…',scanToday:'Сегодня',scanTotal:'Всего сканировано',scanValidCount:'Действительные',scanQrScanner:'Сканер QR-кодов',scanReadyLabel:'Готов',scanStartCamera:'Включить камеру',scanEnterCode:'Ввести код',scanTicketCode:'Код билета (QR)',scanVerify:'Проверить',scanClose:'Закрыть',scanAgain:'Сканировать снова',scanHistoryTitle:'История сканирования',scanHistorySubtitle:'Недавно зарегистрированные посетители',scanRefresh:'Обновить',scanHistoryLoading:'Загрузка истории…',scanHistoryEmpty:'Пока нет отсканированных посетителей.',scanSuccessTitle:'Билет действителен',scanDuplicateTitle:'Билет уже использован',scanInvalidTitle:'Недействительный билет',scanVerifiedAt:'Время сканирования',scanAttendee:'Посетитель',scanEvent:'Событие',scanUsedBadge:'ИСПОЛЬЗОВАН',scanStatusValid:'ДЕЙСТВИТЕЛЕН',scanStatusUsed:'УЖЕ ИСПОЛЬЗОВАН',scanStatusInvalid:'НЕДЕЙСТВИТЕЛЕН',scanAnalyzingStatus:'Проверка билета…',scanAccessGranted:'Вход разрешён',scanAdmissionDenied:'Вход запрещён — билет уже использован.',scanSignInRequired:'Войдите через Pi, чтобы просмотреть историю.'},
 ar:{scanTicket:'مسح التذاكر',scanAnalyzing:'جارٍ تحليل التذكرة…',scanToday:'اليوم',scanTotal:'إجمالي عمليات المسح',scanValidCount:'صالحة',scanQrScanner:'ماسح رمز QR',scanReadyLabel:'جاهز',scanStartCamera:'تشغيل الكاميرا',scanEnterCode:'إدخال الرمز',scanTicketCode:'رمز التذكرة (QR)',scanVerify:'تحقق',scanClose:'إغلاق',scanAgain:'امسح مرة أخرى',scanHistoryTitle:'سجل المسح',scanHistorySubtitle:'الحاضرون الذين تم تسجيلهم مؤخرًا',scanRefresh:'تحديث',scanHistoryLoading:'جارٍ تحميل سجل المسح…',scanHistoryEmpty:'لا يوجد حاضرون تم مسح تذاكرهم بعد.',scanSuccessTitle:'تذكرة صالحة',scanDuplicateTitle:'التذكرة مستخدمة بالفعل',scanInvalidTitle:'تذكرة غير صالحة',scanVerifiedAt:'وقت المسح',scanAttendee:'الحاضر',scanEvent:'الفعالية',scanUsedBadge:'مستخدمة',scanStatusValid:'صالحة',scanStatusUsed:'مستخدمة بالفعل',scanStatusInvalid:'غير صالحة',scanAnalyzingStatus:'جارٍ التحقق من التذكرة…',scanAccessGranted:'تم السماح بالدخول',scanAdmissionDenied:'تم رفض الدخول — هذه التذكرة مستخدمة بالفعل.',scanSignInRequired:'سجّل الدخول باستخدام Pi لعرض سجل المسح.'},
 hi:{scanTicket:'टिकट स्कैन करें',scanAnalyzing:'टिकट का विश्लेषण हो रहा है…',scanToday:'आज',scanTotal:'कुल स्कैन',scanValidCount:'मान्य',scanQrScanner:'QR कोड स्कैनर',scanReadyLabel:'तैयार',scanStartCamera:'कैमरा शुरू करें',scanEnterCode:'कोड दर्ज करें',scanTicketCode:'टिकट कोड (QR)',scanVerify:'सत्यापित करें',scanClose:'बंद करें',scanAgain:'फिर स्कैन करें',scanHistoryTitle:'स्कैन इतिहास',scanHistorySubtitle:'हाल ही में जाँचे गए प्रतिभागी',scanRefresh:'रीफ़्रेश',scanHistoryLoading:'स्कैन इतिहास लोड हो रहा है…',scanHistoryEmpty:'अभी तक कोई प्रतिभागी स्कैन नहीं हुआ।',scanSuccessTitle:'मान्य टिकट',scanDuplicateTitle:'टिकट पहले ही इस्तेमाल हो चुका है',scanInvalidTitle:'अमान्य टिकट',scanVerifiedAt:'स्कैन समय',scanAttendee:'प्रतिभागी',scanEvent:'कार्यक्रम',scanUsedBadge:'इस्तेमाल किया गया',scanStatusValid:'मान्य',scanStatusUsed:'पहले इस्तेमाल किया गया',scanStatusInvalid:'अमान्य',scanAnalyzingStatus:'टिकट सत्यापित हो रहा है…',scanAccessGranted:'प्रवेश की अनुमति',scanAdmissionDenied:'प्रवेश अस्वीकृत — यह टिकट पहले ही इस्तेमाल हो चुका है।',scanSignInRequired:'स्कैन इतिहास देखने के लिए Pi से साइन इन करें।'}
};
function scanEnglish(key) { const lang = (typeof currentLang === 'string' && BETIX_SCAN_LOCALES[currentLang]) ? currentLang : 'en'; return (BETIX_SCAN_LOCALES[lang] && BETIX_SCAN_LOCALES[lang][key]) || BETIX_SCAN_EN[key] || key; }
function applyScanTranslations() {
  document.querySelectorAll('#scanPage [data-scan-i18n]').forEach(el => { const key = el.getAttribute('data-scan-i18n'); if (key) el.textContent = scanEnglish(key); });
  const manual = document.getElementById('manualCodeInput'); if (manual) manual.placeholder = currentLang === 'en' ? 'Ex: 1698765432-1-a3b4' : scanEnglish('scanTicketCode');
  const historySearch = document.getElementById('historySearchInput'); if (historySearch) historySearch.placeholder = scanEnglish('scanHistorySearch');
}

function t(key) {
    const lang = currentLang || 'en';
    if (betixExtraTranslations[lang] && betixExtraTranslations[lang][key] !== undefined) return betixExtraTranslations[lang][key];
    if (translations[lang] && translations[lang][key] !== undefined) return translations[lang][key];
    if (betixExtraTranslations.en && betixExtraTranslations.en[key] !== undefined) return betixExtraTranslations.en[key];
    if (translations.en && translations.en[key] !== undefined) return translations.en[key];
    return key;
}

function categoryTranslationKey(category) {
    const normalized = String(category || '').trim().toLowerCase();
    const map = {concert:'concert', concerts:'concert', sport:'sport', sports:'sport', football:'sport', conference:'conference', training:'training', cinema:'cinema', festival:'festival', theatre:'theatre', theater:'theatre', dance:'dance', exhibition:'exhibition', gala:'gala', seminar:'seminar', formation:'formation', course:'formation'};
    return map[normalized] || null;
}
function translateCategory(category) {
    const key = categoryTranslationKey(category);
    return key ? t(key) : String(category || '');
}

// ============================================================
// IMAGES DE TICKET PAR CATÉGORIE (AJOUT)
// ============================================================
const ticketImages = {
    'Concert': 'ticket-concert.png',
    'Sport': 'ticket-sport.png',
    'Football': 'ticket-football.png',
    'Conference': 'ticket-conference.png',
    'Training': 'ticket-training.png',
    'Cinema': 'ticket-cinema.png',
    'Festival': 'ticket-festival.png',
    'Theatre': 'ticket-theatre.png',
    'Dance': 'ticket-dance.png',
    'Exhibition': 'ticket-exhibition.png',
    'Gala': 'ticket-gala.png',
    'Seminar': 'ticket-seminar.png',
    'Formation': 'ticket-formation.png',
    'default': 'ticket-default.png'
};

// ============================================================
// VARIABLES GLOBALES
// ============================================================
let events = [];
let tickets = [];
let usedTickets = [];
let currentUser = { 
    name: 'Guest', 
    wallet: null, 
    piUid: null, 
    memberSince: '2026', 
    loyaltyPoints: 0,
    first_name: '',
    last_name: '',
    country: '',
    address: '',
    email: '',
    phone_number: '',
    profile_completed: false,
    profile_reminder_shown: false
};
let currentFilter = 'All';
let currentCountryFilter = 'All';
let searchQuery = '';
let piUser = null;
let ratings = [];
let chatMessages = [];
let connectedUsers = [];
let notifications = [];
let adminPassword = ''; // Admin code is never stored or embedded in frontend source.
let lastActivity = localStorage.getItem('betix_last_activity') || Date.now();
let pageHistory = ['home'];
let logoClickCount = 0;
let pendingEventData = null;
let editingEventId = null;
let selectedEventForPurchase = null;
let uploadedImages = {};
let adminSessionTimer = 1800;
let adminTimerInterval = null;
let adminLogs = [];
let heroSlides = [];
const SECURE_KEY = 'BETIX_SECURE_KEY_2026_v1';
let pendingTickets = JSON.parse(localStorage.getItem('betix_pending_tickets') || '[]');
let allUsersCache = [];


// ============================================================
// CACHE MANAGER
// ============================================================
const CACHE_DURATION_EVENTS = 5 * 60 * 1000;
const CACHE_DURATION_TICKETS = 60 * 1000;
const CACHE_DURATION_SLIDES = 10 * 60 * 1000;

function getCachedData(key, maxAge) {
    try {
        const cached = localStorage.getItem(key);
        if (!cached) return null;
        const parsed = JSON.parse(cached);
        if (!parsed || typeof parsed !== 'object') return null;
        const age = Date.now() - Number(parsed.timestamp || 0);
        if (age >= 0 && age < maxAge) return parsed.data;
    } catch (e) {
        console.warn('Cache read error:', key, e);
    }
    return null;
}

function setCachedData(key, data) {
    try { localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() })); }
    catch (e) { console.warn('Cache write error:', key, e); }
}

function clearCache(key) {
    if (key) {
        if (key.endsWith('*')) {
            const prefix = key.slice(0, -1);
            Object.keys(localStorage).forEach(k => { if (k.startsWith(prefix)) localStorage.removeItem(k); });
        } else localStorage.removeItem(key);
        return;
    }
    clearCache('betix_cached_tickets_*');
    localStorage.removeItem('betix_cached_events');
    localStorage.removeItem('betix_cached_slides');
    localStorage.removeItem('betix_admin_cached_tickets');
}

// ============================================================
// UTILITAIRE : ÉVÉNEMENT TERMINÉ / EN COURS
// ============================================================
function isEventPast(event) {
    if (!event || !event.date) return false;
    const startDate = new Date(event.date);
    if (isNaN(startDate.getTime())) return false;
    const endDate = new Date(startDate);
    const val = parseFloat(event.durationValue) || 0;
    switch (event.durationUnit) {
        case 'hours': endDate.setHours(endDate.getHours() + val); break;
        case 'days': endDate.setDate(endDate.getDate() + val); break;
        case 'weeks': endDate.setDate(endDate.getDate() + val * 7); break;
        case 'months': endDate.setMonth(endDate.getMonth() + val); break;
        case 'years': endDate.setFullYear(endDate.getFullYear() + val); break;
        default: endDate.setHours(endDate.getHours() + 3);
    }
    return Date.now() > endDate.getTime();
}

function isEventLive(event) {
    if (!event || !event.date) return false;
    const start = new Date(event.date);
    if (isNaN(start.getTime())) return false;
    const end = new Date(start);
    const val = parseFloat(event.durationValue) || 0;
    switch (event.durationUnit) {
        case 'hours': end.setHours(end.getHours() + val); break;
        case 'days': end.setDate(end.getDate() + val); break;
        case 'weeks': end.setDate(end.getDate() + val * 7); break;
        case 'months': end.setMonth(end.getMonth() + val); break;
        case 'years': end.setFullYear(end.getFullYear() + val); break;
        default: end.setHours(end.getHours() + 3);
    }
    const now = Date.now();
    return now >= start.getTime() && now <= end.getTime();
}

let searchTimeout = null;
let realtimeChannel = null;
let cancelEventId = null;
let revenueChartInstance = null;
let categoryChartInstance = null;
let adminEventsCurrentPage = 1;
const ADMIN_EVENTS_PER_PAGE = 10;
let adminTicketsCache = [];

// ============================================================
// PARAMÈTRES DE L'APPLICATION
// ============================================================
let appSettings = {
    commissionPercent: 5,
    serviceFeePercent: 2,
    piRate: 1
};

// ============================================================
// GESTION DU PROFIL LOCAL
// ============================================================
function loadLocalProfile() {
    try {
        return JSON.parse(localStorage.getItem('betix_profile') || '{}');
    } catch { return {}; }
}

function saveLocalProfile(profileData) {
    localStorage.setItem('betix_profile', JSON.stringify(profileData));
}

function mergeProfileWithCurrentUser() {
    const local = loadLocalProfile();
    const fields = ['first_name', 'last_name', 'country', 'address', 'email', 'phone_number', 'profile_completed', 'profile_reminder_shown'];
    fields.forEach(f => {
        if (local[f] !== undefined) currentUser[f] = local[f];
    });
    if (local.profile_completed) currentUser.profile_completed = true;
    saveUser();
}

// ============================================================
// VÉRIFICATIONS DE CONNEXION ET PROFIL
// ============================================================
function requireLogin() {
    if (!currentUser.wallet && !currentUser.piUid) {
        addNotification('Please connect your Pi account before performing this action.', 'warning');
        alert(t('pleaseConnect'));
        return false;
    }
    return true;
}

function requireProfileComplete() {
    const check = checkProfileComplete();
    if (!check.complete) {
        const missing = check.missing.join(', ');
        const msg = 'Please complete your profile before performing this action. Missing: ' + missing;
        addNotification(msg, 'warning');
        redirectToProfileWithMessage(msg);
        return false;
    }
    return true;
}

// ============================================================
// PI SDK
// ============================================================
let piSDKReady = false;
let piPaymentScopeReady = false;
let piSDKInitPromise = null;

function initPiSDK() {
    const pi = window.Pi || (typeof Pi !== 'undefined' ? Pi : null);
    if (!pi || typeof pi.init !== 'function') return false;
    if (!piSDKInitPromise) {
        piSDKInitPromise = Promise.resolve()
            .then(() => pi.init({ version: '2.0', sandbox: false }))
            .then(() => {
                piSDKReady = true;
                console.info('[Betix] Pi SDK initialized.');
                return true;
            })
            .catch(error => {
                piSDKInitPromise = null;
                piSDKReady = false;
                console.error('[Betix] Pi SDK initialization failed:', error);
                throw error;
            });
    }
    return piSDKInitPromise;
}

// Retry discovery only; never initialize multiple Pi SDK instances in parallel.
try { Promise.resolve(initPiSDK()).catch(() => {}); } catch (_) {}
[500, 1000, 2000, 3000, 5000].forEach(delay => {
    setTimeout(() => {
        if (!piSDKReady) {
            try { Promise.resolve(initPiSDK()).catch(() => {}); } catch (_) {}
        }
    }, delay);
});


// ============================================================
// PI ADS — EVENT-TRIGGERED INTERSTITIALS ONLY (NO REWARDS)
let betixInterstitialShowing = false;
async function showBetixInterstitialNow(reason) {
    if (betixInterstitialShowing || !['follow','purchase','logout'].includes(reason)) return false;
    if (!window.Pi || !window.Pi.Ads || typeof window.Pi.Ads.showAd !== 'function') return false;
    betixInterstitialShowing = true;
    try {
        let ready = await window.Pi.Ads.isAdReady('interstitial');
        if (!ready || ready.ready !== true) {
            const requested = await window.Pi.Ads.requestAd('interstitial');
            if (!requested || requested.result !== 'AD_LOADED') return false;
        }
        const shown = await window.Pi.Ads.showAd('interstitial');
        return !!(shown && shown.result === 'AD_CLOSED');
    } catch (e) {
        console.warn('Pi interstitial unavailable:', e);
        return false;
    } finally {
        betixInterstitialShowing = false;
    }
}

async function ensurePiSDKReady() {
    const deadline = Date.now() + 20000;
    let lastInitError = null;
    while (Date.now() < deadline) {
        const pi = window.Pi || (typeof Pi !== 'undefined' ? Pi : null);
        if (pi && typeof pi.init === 'function' && typeof pi.authenticate === 'function') {
            try {
                await initPiSDK();
                if (piSDKReady) return true;
            } catch (error) {
                lastInitError = error;
                // Allow a later tap to retry after a transient SDK initialization failure.
                await new Promise(resolve => setTimeout(resolve, 500));
            }
        } else {
            await new Promise(resolve => setTimeout(resolve, 250));
        }
    }
    if (lastInitError) {
        throw new Error('Pi SDK initialization failed: ' + (lastInitError.message || 'Please reopen Betix in Pi Browser.'));
    }
    throw new Error('Pi SDK was not detected. Open Betix inside Pi Browser, then tap Connect again.');
}

const BACKEND_URL = String(
    window.BETIX_CONFIG?.backendURL || "https://api.betix-app.com"
).replace(/\/+$/, "");
async function fetchWithTimeout(url, options = {}, timeoutMs = 20000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try { return await fetch(url, { ...options, signal: controller.signal, cache: 'no-store' }); }
    finally { clearTimeout(timer); }
}
let betixBackendWakeError = '';

async function warmPiBackend() {
    betixBackendWakeError = '';
    try {
        // Check the explicit Express health route; do not treat a root 404 as health.
        const response = await fetchWithTimeout(
            BACKEND_URL + '/api/health',
            { method: 'GET', headers: { 'Accept': 'application/json' } },
            90000
        );

        if (!response.ok) {
            throw new Error('Health check returned HTTP ' + response.status);
        }

        const health = await response.json();
        if (!health || health.status !== 'OK') {
            throw new Error('Unexpected health response from Betix backend');
        }

        console.info('[Betix] Backend health check passed.');
        return true;
    } catch (error) {
        betixBackendWakeError = error && error.name === 'AbortError'
            ? 'Render health check timed out after 90 seconds'
            : (error && error.message ? error.message : String(error));
        console.error('[Betix] Backend health check failed:', error);
        return false;
    }
}

let isResolving = false;
let resolveAttempts = 0;
async function onIncompletePaymentFound(payment) {
    if (isResolving || resolveAttempts > 3) return null;
    isResolving = true;
    resolveAttempts++;
    try {
        const response = await fetch(BACKEND_URL + '/api/pi/resolve', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ paymentId: payment.identifier })
        });
        const result = await response.json();
        if (result.status === 'completed' || result.status === 'cancelled') {
            setTimeout(() => window.location.reload(), 2000);
            return result;
        }
    } catch(e) {}
    finally { isResolving = false; setTimeout(() => { resolveAttempts = 0; }, 10000); }
    return null;
}

// ============================================================
// FONCTIONS UTILITAIRES
// ============================================================
function escapeHtml(str) { if (!str) return ''; return str.replace(/[&<>]/g, m => { if (m === '&') return '&amp;'; if (m === '<') return '&lt;'; if (m === '>') return '&gt;'; return m; }); }
function formatDate(dateStr) { 
    if (!dateStr) return 'Date to be defined';
    const d = new Date(dateStr); 
    return !isNaN(d.getTime()) ? d.toLocaleDateString('en-US') : 'Date to be defined'; 
}
function formatDateTime(dateStr) { 
    if (!dateStr) return 'Date to be defined';
    const d = new Date(dateStr); 
    return !isNaN(d.getTime()) ? d.toLocaleString('en-US') : 'Date to be defined'; 
}

const eventImagesList = {
    Concert: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop',
    Sport: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop',
    Football: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop',
    Conference: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
    Training: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop',
    Cinema: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop',
    Festival: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop',
    Theatre: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&h=400&fit=crop',
    Dance: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&h=400&fit=crop',
    Exhibition: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&h=400&fit=crop',
    Gala: 'https://images.unsplash.com/photo-1530023367847-a683933f4172?w=600&h=400&fit=crop',
    Seminar: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop',
    Formation: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop'
};

function initCharCounters() {
    const fields = [
        { id: 'eventTitle', counterId: 'titleCharCounter', max: 25 },
        { id: 'eventLocation', counterId: 'locationCharCounter', max: 30 },
        { id: 'eventDescription', counterId: 'descCharCounter', max: 150 },
        { id: 'eventConditions', counterId: 'condCharCounter', max: 40 }
    ];
    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const counter = document.getElementById(field.counterId);
        if (input && counter) {
            input.addEventListener('input', function() {
                const remaining = field.max - this.value.length;
                counter.textContent = remaining + ' characters remaining';
                counter.className = 'char-counter';
                if (remaining < 5) counter.classList.add('warning');
                else if (remaining > field.max * 0.7) counter.classList.add('good');
            });
            const rem = field.max - input.value.length;
            counter.textContent = rem + ' characters remaining';
            if (rem < 5) counter.classList.add('warning');
            else if (rem > field.max * 0.7) counter.classList.add('good');
        }
    });
}

// ============================================================
// FONCTIONS SUPABASE
// ============================================================
async function uploadEventImage(eventId, base64Data, index) {
    try {
        const response = await fetch(base64Data);
        const blob = await response.blob();
        const filePath = eventId + '/image_' + index + '_' + Date.now() + '.webp';
        const { data, error } = await supabaseClient.storage.from('events-images').upload(filePath, blob, { contentType: blob.type, cacheControl: '3600', upsert: true });
        if (error) throw error;
        const { data: publicUrlData } = supabaseClient.storage.from('events-images').getPublicUrl(filePath);
        return publicUrlData.publicUrl;
    } catch (error) { return null; }
}

async function saveHeroSlideToSupabase(slideData, index) {
    try {
        const dbSlide = {
            image_url: slideData.image,
            badge: slideData.badge || '',
            title: slideData.title,
            description: slideData.description || '',
            sort_order: (index !== undefined && index >= 0) ? index : 0,
            updated_at: new Date().toISOString()
        };
        if (slideData.id) {
            const { error } = await supabaseClient.from('hero_slides').update(dbSlide).eq('id', slideData.id);
            if (error) throw error;
        } else {
            dbSlide.created_at = new Date().toISOString();
            const { error } = await supabaseClient.from('hero_slides').insert(dbSlide);
            if (error) throw error;
        }
        return true;
    } catch (error) { return false; }
}

async function deleteHeroSlideFromSupabase(id) {
    try {
        const { error } = await supabaseClient.from('hero_slides').delete().eq('id', id);
        if (error) throw error;
        return true;
    } catch (error) { return false; }
}

async function migrateHeroSlides(slides) {
    for (let i = 0; i < slides.length; i++) await saveHeroSlideToSupabase(slides[i], i);
}

async function uploadHeroImage(base64Data, filename) {
    try {
        const response = await fetch(base64Data);
        const blob = await response.blob();
        const filePath = 'hero/' + filename.replace(/\s+/g, '_') + '_' + Date.now() + '.webp';
        const { data, error } = await supabaseClient.storage.from('events-images').upload(filePath, blob, { contentType: blob.type, cacheControl: '3600', upsert: true });
        if (error) throw error;
        const { data: publicUrlData } = supabaseClient.storage.from('events-images').getPublicUrl(filePath);
        return publicUrlData.publicUrl;
    } catch (error) { return null; }
}

async function loadHeroSlides() {
    const cacheKey = 'betix_cached_slides';
    const cached = getCachedData(cacheKey, CACHE_DURATION_SLIDES);
    if (cached) { heroSlides = cached; initHeroSlider(); renderAdminSlides(); return heroSlides; }
    try {
        const { data, error } = await supabaseClient.from('hero_slides').select('*').order('sort_order', { ascending: true });
        if (error) throw error;
        if (data && data.length > 0) heroSlides = data.map(s => ({ id: s.id, image: s.image_url, badge: s.badge || '', title: s.title, description: s.description || '' }));
        else {
            const local = localStorage.getItem('betix_hero_slides');
            if (local) { try { heroSlides = JSON.parse(local); await migrateHeroSlides(heroSlides); } catch(e) { heroSlides = []; } }
            else { heroSlides = [
                { image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=600&fit=crop', badge: 'Music Festival', title: 'Summer Music Festival 2026', description: '3 days of electrifying performances by top artists' },
                { image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=600&fit=crop', badge: 'Football', title: 'Champions League Final', description: 'The biggest football event of the year live' },
                { image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&h=600&fit=crop', badge: 'Conference', title: 'Web3 Summit 2026', description: 'The future of decentralized technology unveiled' },
                { image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&h=600&fit=crop', badge: 'Cinema', title: 'International Film Festival', description: 'Premieres and exclusive screenings' },
                { image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&h=600&fit=crop', badge: 'Concert', title: 'World Tour Concert', description: 'An unforgettable night with global superstars' }
            ]; await migrateHeroSlides(heroSlides); }
        }
        setCachedData(cacheKey, heroSlides); localStorage.setItem('betix_hero_slides', JSON.stringify(heroSlides));
        initHeroSlider(); renderAdminSlides(); return heroSlides;
    } catch (error) {
        console.error('Error loading hero slides:', error);
        const local = localStorage.getItem('betix_hero_slides');
        if (local) { try { heroSlides = JSON.parse(local); } catch(e) { heroSlides = []; } }
        initHeroSlider(); renderAdminSlides(); return heroSlides;
    }
}

// ============================================================
// SAUVEGARDE UTILISATEUR DANS SUPABASE
// ============================================================
async function saveUserToSupabase(piUid, username, wallet, points) {
    points = points || 0;
    try {
        const now = new Date().toISOString();
        const userData = {
            pi_uid: piUid,
            username: username || piUid,
            wallet: wallet || piUid,
            points: points,
            first_name: currentUser.first_name || '',
            last_name: currentUser.last_name || '',
            country: currentUser.country || '',
            address: currentUser.address || '',
            email: currentUser.email || '',
            phone_number: currentUser.phone_number || '',
            profile_completed: currentUser.profile_completed || false,
            profile_reminder_shown: currentUser.profile_reminder_shown || false,
            updated_at: now,
            last_seen: now
        };
        const { data: existing, error: checkError } = await supabaseClient.from('users').select('pi_uid').eq('pi_uid', piUid).single();
        if (checkError && checkError.code !== 'PGRST116') throw checkError;
        if (existing) {
            const { error } = await supabaseClient.from('users').update(userData).eq('pi_uid', piUid);
            if (error) throw error;
        } else {
            userData.created_at = now;
            const { error } = await supabaseClient.from('users').insert(userData);
            if (error) throw error;
        }
        console.log('User saved to Supabase:', piUid);
        return true;
    } catch (error) {
        console.error('saveUserToSupabase error:', error);
        return false;
    }
}

// ============================================================
// SAVE EVENT ET TICKET
// ============================================================
async function saveEventToSupabase(eventData) {
    try {
        if (!eventData || !eventData.id) return false;
        const standardPrice = eventData.price || 0.0003;
        const imageUrls = eventData.images && eventData.images.length > 0 ? JSON.stringify(eventData.images) : null;
        const dbEvent = {
            id: eventData.id,
            organizer_pi_uid: eventData.organizerPiUid || currentUser.piUid || currentUser.pi_uid || eventData.organizer || currentUser.wallet || 'unknown',
            organizer_name: eventData.organizerName || eventData.organizer || currentUser.name || 'Anonymous',
            title: eventData.title || 'Untitled',
            description: eventData.description || '',
            image_url: eventData.coverImage || (eventData.images && eventData.images[0]) || '',
            image_urls: imageUrls,
            location: eventData.location || '',
            pays: eventData.pays || eventData.country || 'France',
            event_date: eventData.date || new Date().toISOString(),
            category: eventData.category || '',
            ticket_price_standard: standardPrice,
            ticket_standard_enabled: true,
            max_tickets: eventData.seatsTotal || 0,
            created_at: eventData.createdAt || new Date().toISOString(),
            conditions: eventData.conditions || '',
            duration_value: eventData.durationValue || null,
            duration_unit: eventData.durationUnit || null,
            standard_seats: eventData.seatsTotal || 0,
            standard_sold: eventData.standardSold || 0,
            is_demo: Boolean(eventData.isDemo),
            updated_at: new Date().toISOString()
        };
        const { error } = await supabaseClient.from('events').upsert(dbEvent, { onConflict: 'id', ignoreDuplicates: false });
        if (error) {
            console.error('Supabase error saving event:', error);
            return false;
        }
        console.log('Event saved to Supabase:', eventData.id);
        clearCache('betix_cached_events');
        return true;
    } catch (error) {
        console.error('saveEventToSupabase exception:', error);
        return false;
    }
}


/* Update an existing event in Supabase and report failures to the caller. */
async function updateEventInSupabase(eventId, updates) {
    try {
        if (!eventId || !updates || typeof updates !== 'object') return false;
        const payload = Object.assign({}, updates, { updated_at: new Date().toISOString() });
        const { error } = await supabaseClient.from('events').update(payload).eq('id', eventId);
        if (error) {
            console.error('Supabase error updating event:', error);
            return false;
        }
        clearCache('betix_cached_events');
        return true;
    } catch (error) {
        console.error('updateEventInSupabase exception:', error);
        return false;
    }
}

async function saveTicketToSupabase(ticketData) {
    try {
        if (!ticketData || !ticketData.id) return false;
        const dbTicket = {
            id: ticketData.id,
            event_id: ticketData.eventId || '',
            buyer_pi_uid: ticketData.buyerWallet || ticketData.userWallet || currentUser.wallet || 'unknown',
            buyer_name: ticketData.buyerName || ticketData.buyerWallet || currentUser.name || 'Anonymous',
            buyer_email: ticketData.buyerEmail || '',
            buyer_phone: ticketData.buyerPhone || '',
            ticket_type: 'standard',
            price: parseFloat(ticketData.price) || 0,
            qr_code: ticketData.qrCode || 'BETIX-' + Date.now(),
            status: ticketData.status || 'Valid',
            purchase_date: ticketData.purchaseDate || new Date().toISOString(),
            expiration_date: ticketData.expiration_date || calculateTicketExpiration(ticketData.eventDate),
            event_title: ticketData.eventTitle || 'Event',
            event_location: ticketData.eventLocation || 'Online',
            pays: ticketData.pays || ticketData.eventPays || 'France',
            transaction_id: ticketData.transactionId || '',
            category: ticketData.category || '',
            duration_value: ticketData.durationValue || null,
            duration_unit: ticketData.durationUnit || null,
            organizer_name: ticketData.organizerName || '',
            organizer_pi_uid: ticketData.organizerPiUid || '',
            ticket_number: ticketData.ticketNumber || null,
            updated_at: new Date().toISOString()
        };
        // A stale browser copy must never change a checked-in ticket back to Valid.
        const existingResult = await supabaseClient.from('tickets').select('status,used_at,used_by').eq('id', ticketData.id).maybeSingle();
        if (!existingResult.error && existingResult.data && existingResult.data.status === 'Used') {
            dbTicket.status = 'Used';
            dbTicket.used_at = existingResult.data.used_at || ticketData.usedAt || new Date().toISOString();
            dbTicket.used_by = existingResult.data.used_by || ticketData.usedBy || null;
        } else {
            dbTicket.used_at = ticketData.usedAt || null;
            dbTicket.used_by = ticketData.usedBy || null;
        }
        const { error } = await supabaseClient.from('tickets').upsert(dbTicket, { onConflict: 'id', ignoreDuplicates: false });
        if (error) {
            console.error('Supabase error saving ticket:', error);
            return false;
        }
        console.log('Ticket saved to Supabase:', ticketData.id);
        clearCache('betix_cached_tickets_' + (ticketData.buyerWallet || ticketData.userWallet || currentUser.piUid || currentUser.wallet || ''));
        return true;
    } catch (error) {
        console.error('saveTicketToSupabase exception:', error);
        return false;
    }
}

// ============================================================
// CHARGEMENT DES TICKETS DEPUIS SUPABASE
// ============================================================

function getBetixTicketOwnerIdentifiers(primaryId) {
    const values = [primaryId, currentUser?.piUid, currentUser?.wallet, currentUser?.oauthPiUid]
        .map(value => String(value || '').trim())
        .filter(Boolean);
    return [...new Set(values)];
}
function getBetixTicketCacheKey(primaryId) {
    const ids = getBetixTicketOwnerIdentifiers(primaryId);
    return 'betix_cached_tickets_v2_' + encodeURIComponent(ids.join('|'));
}

async function loadTicketsFromSupabase(piUid, forceRefresh = false) {
    if (!piUid) return [];
    const identifiers = getBetixTicketOwnerIdentifiers(piUid);
    const cacheKey = getBetixTicketCacheKey(piUid);
    if (forceRefresh) localStorage.removeItem(cacheKey);
    const cached = forceRefresh ? null : getCachedData(cacheKey, CACHE_DURATION_TICKETS);
    if (Array.isArray(cached)) return cached;

    try {
        const { data, error } = await supabaseClient
            .from('tickets')
            .select('*')
            .in('buyer_pi_uid', identifiers)
            .order('purchase_date', { ascending: false });
        if (error) throw error;

        const mapped = (data || []).map(t => ({
            id: t.id, eventId: t.event_id, eventTitle: t.event_title || 'Event',
            eventDate: deriveEventDateFromExpiration(t.expiration_date) || t.purchase_date,
            expiration_date: t.expiration_date || calculateTicketExpiration(t.purchase_date),
            eventLocation: t.event_location || 'Online', category: t.category || '', price: t.price || 0,
            buyerName: t.buyer_name || 'Anonymous', buyerEmail: t.buyer_email || '', buyerPhone: t.buyer_phone || '',
            buyerWallet: t.buyer_pi_uid || '', purchaseDate: t.purchase_date, transactionId: t.transaction_id,
            qrCode: t.qr_code, status: t.status || 'Valid', refunded: Boolean(t.refunded),
            durationValue: t.duration_value || null, durationUnit: t.duration_unit || null,
            organizerName: t.organizer_name || '', organizerPiUid: t.organizer_pi_uid || '', pays: t.pays || 'France',
            ticketNumber: t.ticket_number, usedAt: t.used_at || null, usedBy: t.used_by || null
        }));
        if (mapped.length > 0) setCachedData(cacheKey, mapped);
        return mapped;
    } catch (error) {
        console.error('Error loading tickets from Supabase:', error);
        return [];
    }
}
// ============================================================
// CHARGEMENT DES ÉVÉNEMENTS DEPUIS SUPABASE
// ============================================================
async function loadEventsFromSupabase(forceRefresh = false) {
    const cacheKey = 'betix_cached_events';
    if (forceRefresh) localStorage.removeItem(cacheKey);
    const cached = forceRefresh ? null : getCachedData(cacheKey, CACHE_DURATION_EVENTS);
    if (Array.isArray(cached) && cached.length > 0) {
        console.log('📦 Using cached events');
        return cached;
    }

    let lastError = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const { data, error } = await supabaseClient
                .from('events')
                .select('*')
                .order('event_date', { ascending: true });
            if (error) throw error;

            const mapped = (data || []).map(e => {
                let imagesArray = [];
                if (e.image_urls) {
                    try {
                        const parsed = JSON.parse(e.image_urls);
                        if (Array.isArray(parsed)) imagesArray = parsed.filter(url => url && typeof url === 'string' && url.startsWith('http'));
                    } catch (parseErr) {
                        console.warn('Could not parse image_urls for event', e.id, parseErr);
                    }
                }
                if (imagesArray.length === 0 && e.image_url && e.image_url.startsWith('http')) imagesArray.push(e.image_url);
                if (imagesArray.length === 0) imagesArray.push(eventImagesList[e.category] || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop');
                const standardSeats = e.standard_seats || 0;
                const standardSold = e.standard_sold || 0;
                return {
                    id: String(e.id), title: e.title || 'Untitled', category: e.category || '', pays: e.pays || 'France', country: e.pays || 'France',
                    date: e.event_date || new Date().toISOString(), location: e.location || '', description: e.description || '', conditions: e.conditions || '',
                    price: e.ticket_price_standard || 0, seatsTotal: e.max_tickets || 0, seatsLeft: (e.max_tickets || 0) - standardSold,
                    images: imagesArray, coverImage: imagesArray[0] || '', organizer: e.organizer_pi_uid || '', organizerName: e.organizer_name || '', organizerPiUid: e.organizer_pi_uid || '',
                    createdAt: e.created_at || new Date().toISOString(), durationValue: e.duration_value || null, durationUnit: e.duration_unit || null,
                    standardSeats, standardSold, standardLeft: standardSeats - standardSold, isDemo: Boolean(e.is_demo),
                    status: e.status || 'active', cancelledAt: e.cancelled_at || null, cancellationReason: e.cancellation_reason || null,
                    ticketTypes: { standard: { enabled: e.ticket_standard_enabled || false, price: e.ticket_price_standard || 0 } }
                };
            });
            // Do not cache a blank response: mobile networks can briefly return empty data during startup.
            if (mapped.length > 0) setCachedData(cacheKey, mapped);
            return mapped;
        } catch (error) {
            lastError = error;
            console.warn(`[Betix] Events fetch attempt ${attempt}/3 failed:`, error);
            if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 700 * attempt));
        }
    }

    console.error('Error loading events from Supabase after retries:', lastError);
    try {
        const local = JSON.parse(localStorage.getItem('betix_events') || '[]');
        if (Array.isArray(local) && local.length) return local;
        const backup = restoreBackupData();
        if (Array.isArray(backup?.events) && backup.events.length) return backup.events;
    } catch (_) {}
    return [];
}
// ============================================================
// SAUVEGARDE PERMANENTE
// ============================================================
function saveBackupData(eventsData, ticketsData) {
    try {
        localStorage.setItem('betix_backup_events', JSON.stringify(eventsData));
        localStorage.setItem('betix_backup_tickets', JSON.stringify(ticketsData));
        localStorage.setItem('betix_backup_timestamp', Date.now().toString());
    } catch (e) {
        console.warn("Could not save backup data:", e);
    }
}

function restoreBackupData() {
    try {
        const events = JSON.parse(localStorage.getItem('betix_backup_events') || '[]');
        const tickets = JSON.parse(localStorage.getItem('betix_backup_tickets') || '[]');
        if (events.length === 0 && tickets.length === 0) return null;
        return { events, tickets };
    } catch (e) { return null; }
}

// Demo-only display normalization: keep sample events at 200/200.
// This is deliberately client-side and never writes demo values to Supabase.
function normalizeDemoEventSeats(list) {
    return (Array.isArray(list) ? list : []).map(event => {
        if (!event || !event.isDemo) return event;
        return Object.assign({}, event, {
            seatsTotal: 200,
            seatsLeft: 200,
            standardSeats: 200,
            standardLeft: 200,
            standardSold: 0
        });
    });
}

// ============================================================
// LOAD ALL FROM SUPABASE
// ============================================================
async function loadAllFromSupabase() {
    console.log('=== LOAD ALL FROM SUPABASE ==='); loadUsedTickets(); updateSyncStatus('loading');
    const userIdentifier = currentUser.piUid || currentUser.wallet;
    const eventsCached = getCachedData('betix_cached_events', CACHE_DURATION_EVENTS);
    const ticketsCached = userIdentifier ? getCachedData(getBetixTicketCacheKey(userIdentifier), CACHE_DURATION_TICKETS) : [];
    const hasUsableEventCache = Array.isArray(eventsCached) && eventsCached.length > 0;
    if (!hasUsableEventCache) showEventSkeletons(6);
    if (hasUsableEventCache && (!userIdentifier || Array.isArray(ticketsCached))) {
        console.log('✅ Using full cache for events and tickets'); events = normalizeDemoEventSeats(eventsCached); if (userIdentifier) tickets = ticketsCached; else tickets = JSON.parse(localStorage.getItem('betix_tickets') || '[]');
        saveBackupData(events,tickets); updateSyncStatus('success'); renderEventsByCategory(); renderTickets(); renderHistory(); updateProfilePage(); return;
    }
    try {
        const supabaseEvents = await loadEventsFromSupabase(false);
        const localEvents = JSON.parse(localStorage.getItem('betix_events') || '[]');
        events = normalizeDemoEventSeats(mergeArraysById(localEvents, supabaseEvents)); localStorage.setItem('betix_events', JSON.stringify(events)); saveBackupData(events,tickets);
    } catch(error) { console.error('Error loading events from Supabase:',error); events=normalizeDemoEventSeats(JSON.parse(localStorage.getItem('betix_events')||'[]')); }
    if (userIdentifier) {
        try {
            const supabaseTickets=await loadTicketsFromSupabase(userIdentifier); const localTickets=JSON.parse(localStorage.getItem('betix_tickets')||'[]');
            tickets=mergeArraysById(localTickets,supabaseTickets); localStorage.setItem('betix_tickets',JSON.stringify(tickets)); saveBackupData(events,tickets);
        } catch(error) { console.error('Error loading tickets from Supabase:',error); tickets=JSON.parse(localStorage.getItem('betix_tickets')||'[]'); }
    } else tickets=JSON.parse(localStorage.getItem('betix_tickets')||'[]');
    notifications=userIdentifier ? await loadNotificationsFromSupabase() : JSON.parse(localStorage.getItem('betix_notifications')||'[]'); saveNotifications(); updateNotifBadgeHeader();
    await updateExpiredTickets(); updateSyncStatus('success'); renderEventsByCategory(); renderTickets(); renderHistory(); updateProfilePage();
    setTimeout(()=>{if(typeof generateAllQRCodes==='function')generateAllQRCodes();},300); await retryPendingTickets();
}

// ============================================================
// SYNCHRONISATION
// ============================================================
function saveEvents() {
    localStorage.setItem('betix_events', JSON.stringify(events));
    saveBackupData(events, tickets);
    syncEventsToSupabase();
}

function saveTickets() {
    localStorage.setItem('betix_tickets', JSON.stringify(tickets));
    saveUsedTickets();
    saveBackupData(events, tickets);
    syncTicketsToSupabase().catch(() => {});
}

function saveUsedTickets() { localStorage.setItem('betix_used_tickets', JSON.stringify(usedTickets)); }
function loadUsedTickets() { try { usedTickets = JSON.parse(localStorage.getItem('betix_used_tickets') || '[]'); } catch(e) { usedTickets = []; } }

// Tickets stay valid until 24 hours after their event date.
function calculateTicketExpiration(eventDate) {
    const eventTime = new Date(eventDate || Date.now());
    if (isNaN(eventTime.getTime())) return new Date(Date.now() + 86400000).toISOString();
    return new Date(eventTime.getTime() + 24 * 60 * 60 * 1000).toISOString();
}

function deriveEventDateFromExpiration(expirationDate) {
    const expiration = new Date(expirationDate);
    return isNaN(expiration.getTime()) ? null : new Date(expiration.getTime() - 24 * 60 * 60 * 1000).toISOString();
}

async function updateExpiredTickets() {
    const now = new Date();
    let updated = 0;
    for (const ticket of tickets) {
        if (ticket.status === 'Used' || ticket.status === 'Expired' || usedTickets.indexOf(ticket.id) !== -1) continue;
        const expiration = new Date(ticket.expiration_date || calculateTicketExpiration(ticket.eventDate));
        if (!isNaN(expiration.getTime()) && now > expiration) {
            ticket.expiration_date = expiration.toISOString();
            ticket.status = 'Expired';
            await saveTicketToSupabase(ticket);
            updated++;
        }
    }
    if (updated > 0) {
        saveTickets();
        renderTickets();
        renderHistory();
        updateProfilePage();
    }
    return updated;
}

async function saveNotificationToSupabase(notification) {
    try {
        const userId = currentUser.piUid || currentUser.wallet;
        if (!userId || !notification) return null;
        const { data, error } = await supabaseClient.from('notifications').insert({
            user_id: userId,
            message: notification.message,
            type: notification.type || 'info',
            read: Boolean(notification.read),
            created_at: notification.date || new Date().toISOString()
        }).select().single();
        if (error) throw error;
        return data;
    } catch (e) { console.error('saveNotificationToSupabase error:', e); return null; }
}

async function loadNotificationsFromSupabase() {
    const userId = currentUser.piUid || currentUser.wallet;
    if (!userId) return [];
    try {
        const { data, error } = await supabaseClient.from('notifications').select('*').eq('user_id', userId).order('created_at', { ascending: false });
        if (error) throw error;
        return (data || []).map(n => ({ id: String(n.id), message: n.message, type: n.type || 'info', read: Boolean(n.read), date: n.created_at }));
    } catch (e) { console.error('loadNotificationsFromSupabase error:', e); return []; }
}

async function deleteNotificationFromSupabase(id) {
    try {
        const { error } = await supabaseClient.from('notifications').delete().eq('id', id);
        if (error) throw error;
        return true;
    } catch (e) { console.error('deleteNotificationFromSupabase error:', e); return false; }
}

async function markNotificationsAsReadInSupabase(ids) {
    if (!ids || ids.length === 0) return;
    try {
        const { error } = await supabaseClient.from('notifications').update({ read: true }).in('id', ids);
        if (error) throw error;
    } catch (e) { console.error('markNotificationsAsReadInSupabase error:', e); }
}

function saveUser() { 
    localStorage.setItem('betix_user', JSON.stringify(currentUser)); 
    const profileData = {
        first_name: currentUser.first_name || '',
        last_name: currentUser.last_name || '',
        country: currentUser.country || '',
        address: currentUser.address || '',
        email: currentUser.email || '',
        phone_number: currentUser.phone_number || '',
        profile_completed: currentUser.profile_completed || false,
        profile_reminder_shown: currentUser.profile_reminder_shown || false
    };
    saveLocalProfile(profileData);
}

function saveNotifications() { localStorage.setItem('betix_notifications', JSON.stringify(notifications)); }
function saveChatMessages() { localStorage.setItem('betix_chat_messages', JSON.stringify(chatMessages)); }
function saveRatings() { localStorage.setItem('betix_ratings', JSON.stringify(ratings)); }
function saveConnectedUsers() { localStorage.setItem('betix_connected_users', JSON.stringify(connectedUsers)); }

async function syncUserToSupabase() {
    if (!currentUser.piUid && !currentUser.wallet) {
        console.warn('No piUid or wallet, cannot sync user.');
        return;
    }
    const piUid = currentUser.piUid || currentUser.wallet;
    console.log('Syncing user to Supabase...', piUid);
    const success = await saveUserToSupabase(piUid, currentUser.name || 'User', currentUser.wallet || piUid, currentUser.loyaltyPoints || 0);
    if (success) console.log('User synced successfully.');
    else console.error('User sync failed.');
}

async function syncEventsToSupabase() {
    let success = 0;
    for (let i = 0; i < events.length; i++) {
        const saved = await saveEventToSupabase(events[i]);
        if (saved) success++;
        if (i % 5 === 0) await new Promise(r => setTimeout(r, 100));
    }
    console.log('Synced ' + success + '/' + events.length + ' events to Supabase.');
}

async function syncTicketsToSupabase() {
    let success = 0;
    for (let i = 0; i < tickets.length; i++) {
        const saved = await saveTicketToSupabase(tickets[i]);
        if (saved) success++;
        if (i % 5 === 0) await new Promise(r => setTimeout(r, 100));
    }
    if (success < tickets.length) {
        const failed = tickets.slice(success);
        pendingTickets.push(...failed);
        localStorage.setItem('betix_pending_tickets', JSON.stringify(pendingTickets));
    }
    console.log('Synced ' + success + '/' + tickets.length + ' tickets to Supabase.');
}

async function syncAllToSupabase(retryCount = 0) {
    const maxRetries = 3;
    try {
        updateSyncStatus('syncing');
        await syncUserToSupabase();
        await syncEventsToSupabase();
        await syncTicketsToSupabase();
        updateSyncStatus('success');
        return { events: events.length, tickets: tickets.length };
    } catch (error) {
        console.error('syncAllToSupabase error:', error);
        if (retryCount < maxRetries) { await new Promise(r => setTimeout(r, 2000)); return syncAllToSupabase(retryCount + 1); }
        else { updateSyncStatus('error'); return { events: 0, tickets: 0, error: error.message }; }
    }
}

async function retryPendingTickets() {
    if (!pendingTickets || pendingTickets.length === 0) return;
    console.log('Retrying to save', pendingTickets.length, 'pending tickets...');
    const remaining = [];
    for (const ticket of pendingTickets) {
        const success = await saveTicketToSupabase(ticket);
        if (!success) remaining.push(ticket);
    }
    pendingTickets = remaining;
    localStorage.setItem('betix_pending_tickets', JSON.stringify(pendingTickets));
    if (pendingTickets.length === 0) console.log('All pending tickets saved successfully!');
    else console.log('Still', pendingTickets.length, 'tickets pending.');
}

function updateSyncStatus(status) {
    const indicator = document.getElementById('syncStatusIndicator');
    if (!indicator) return;
    const icon = indicator.querySelector('.sync-icon'), text = indicator.querySelector('.sync-text'), dot = indicator.querySelector('.sync-dot');
    if (!icon || !text || !dot) return;
    indicator.className = 'sync-indicator';
    switch(status) {
        case 'loading': indicator.classList.add('syncing'); icon.className = 'sync-icon fas fa-spinner fa-spin'; text.textContent = t('loading'); dot.className = 'sync-dot'; break;
        case 'syncing': indicator.classList.add('syncing'); icon.className = 'sync-icon fas fa-sync fa-spin'; text.textContent = t('syncing'); dot.className = 'sync-dot'; break;
        case 'success': indicator.classList.add('success'); icon.className = 'sync-icon fas fa-check-circle'; text.textContent = t('syncSuccess'); dot.className = 'sync-dot'; break;
        case 'error': indicator.classList.add('error'); icon.className = 'sync-icon fas fa-exclamation-circle'; text.textContent = t('syncError'); dot.className = 'sync-dot'; break;
        default: icon.className = 'sync-icon fas fa-cloud'; text.textContent = t('ready'); dot.className = 'sync-dot';
    }
}

async function forceRefreshData() {
    const btn = document.getElementById('refreshDataBtn');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + t('loading'); }
    try {
        await loadAllFromSupabase();
        await loadHeroSlides();
        await syncAllToSupabase();
        renderEventsByCategory();
        renderTickets();
        renderHistory();
        updateProfilePage();
        if (btn) { btn.innerHTML = '<i class="fas fa-check"></i> ' + t('syncSuccess'); setTimeout(() => { btn.innerHTML = '<i class="fas fa-sync"></i> ' + t('refreshData'); btn.disabled = false; }, 2000); }
        updateSyncStatus('success');
    } catch (error) {
        updateSyncStatus('error');
        if (btn) { btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> ' + t('syncError'); setTimeout(() => { btn.innerHTML = '<i class="fas fa-sync"></i> ' + t('refreshData'); btn.disabled = false; }, 2000); }
    }
}

function mergeArraysById(localArray, supabaseArray) {
    const merged = [...localArray];
    for (const item of supabaseArray) {
        const idx = merged.findIndex(l => l.id === item.id);
        if (idx !== -1) merged[idx] = item;
        else merged.push(item);
    }
    return merged;
}

// ============================================================
// PARAMÈTRES DE L'APPLICATION
// ============================================================
async function loadAppSettings() {
    try {
        const { data, error } = await supabaseClient.from('app_settings').select('key, value');
        if (error) throw error;
        if (data && data.length) {
            data.forEach(row => {
                const key = row.key, val = row.value;
                if (key in appSettings) {
                    if (typeof appSettings[key] === 'number') appSettings[key] = parseFloat(val);
                    else if (typeof appSettings[key] === 'boolean') appSettings[key] = val === 'true' || val === true;
                    else appSettings[key] = val;
                }
            });
        }
        localStorage.setItem('betix_app_settings', JSON.stringify(appSettings));
    } catch (error) {
        console.warn('Could not load app settings from Supabase, using default/local:', error);
        const local = localStorage.getItem('betix_app_settings');
        if (local) try { Object.assign(appSettings, JSON.parse(local)); } catch(e) {}
    }
}

async function saveAppSettings(settings) {
    try {
        for (const [key, value] of Object.entries(settings)) {
            const stringValue = typeof value === 'string' ? value : String(value);
            const { error } = await supabaseClient.from('app_settings').upsert({ key, value: stringValue }, { onConflict: 'key' });
            if (error) throw error;
        }
        Object.assign(appSettings, settings);
        localStorage.setItem('betix_app_settings', JSON.stringify(appSettings));
        return true;
    } catch (error) {
        console.error('Error saving app settings:', error);
        return false;
    }
}

// ============================================================
// VÉRIFICATION DU PROFIL COMPLET
// ============================================================
function checkProfileComplete() {
    const required = ['first_name', 'last_name', 'email', 'address', 'phone_number'];
    const missing = [];
    for (let field of required) {
        if (!currentUser[field] || currentUser[field].trim() === '') missing.push(field.replace('_', ' '));
    }
    return missing.length === 0 ? { complete: true, missing: [] } : { complete: false, missing };
}

function redirectToProfileWithMessage(message) {
    alert(message);
    showPage('profile');
    const msgDiv = document.getElementById('profileSaveMessage');
    if (msgDiv) {
        msgDiv.innerHTML = '<div style="background:#fef3c7; border:1px solid #f59e0b; border-radius:12px; padding:12px; color:#92400e;">' +
            '<i class="fas fa-exclamation-triangle"></i> ' + message +
        '</div>';
        setTimeout(() => { msgDiv.innerHTML = ''; }, 8000);
    }
}

// ============================================================
// QR CODE SÉCURISÉ
// ============================================================
function generateSecureQRData(ticketId, userId, eventId) {
    return ticketId;
}

// ============================================================
// SPINNER GLOBAL
// ============================================================
// Global loader: keep it visible for at least 4 seconds to avoid flicker.
function showLoader(text) {
    const loader = document.getElementById('globalLoader');
    if (!loader) return;

    if (window.__betixLoaderHideTimer) {
        clearTimeout(window.__betixLoaderHideTimer);
        window.__betixLoaderHideTimer = null;
    }

    window.__betixLoaderStartedAt = Date.now();
    const label = document.getElementById('loaderText');
    if (label) label.textContent = text || 'Loading...';
    loader.style.display = 'flex';
    loader.setAttribute('aria-hidden', 'false');
}

function hideLoader() {
    const loader = document.getElementById('globalLoader');
    if (!loader) return;

    const minimumDisplayMs = 4000;
    const elapsed = Date.now() - (window.__betixLoaderStartedAt || Date.now());
    const remaining = Math.max(0, minimumDisplayMs - elapsed);

    if (window.__betixLoaderHideTimer) {
        clearTimeout(window.__betixLoaderHideTimer);
    }

    const finishHiding = () => {
        // Do not hide a loader that has been shown again in the meantime.
        loader.style.display = 'none';
        loader.setAttribute('aria-hidden', 'true');
        window.__betixLoaderHideTimer = null;
        window.__betixLoaderStartedAt = 0;
    };

    if (remaining > 0) {
        window.__betixLoaderHideTimer = setTimeout(finishHiding, remaining);
    } else {
        finishHiding();
    }
}

// ============================================================
// GÉNÉRATION DU TICKET HTML (MODIFIÉ AVEC CLASSE DE CATÉGORIE)
// ============================================================
function generateTicketHTML(ticket) {
    const safeTicket = ticket || {};
    const dateEvent = new Date(safeTicket.eventDate || Date.now());
    const dateFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'To be defined';
    const timeFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 'To be defined';
    const durationValue = safeTicket.durationValue || '';
    const durationUnit = safeTicket.durationUnit || '';
    let durationDisplay = 'N/A';
    if (durationValue && durationUnit) {
        const unitLabels = { hours: 'Hour', days: 'Day', weeks: 'Week', months: 'Month', years: 'Year' };
        durationDisplay = durationValue + ' ' + (unitLabels[durationUnit] || durationUnit);
    }
    const buyerName = (safeTicket.buyerName || 'Not provided').toUpperCase();
    let userEmail = safeTicket.buyerEmail || 'Not provided';
    if (userEmail.length > 18) userEmail = userEmail.substring(0, 16) + '…';
    const userPhone = safeTicket.buyerPhone || 'Not provided';
    const ticketIdShort = safeTicket.id ? String(safeTicket.id).substring(0, 8).toUpperCase() : '00000000';
    const price = Number(safeTicket.price || 0).toFixed(6) + ' Pi';
    const eventTitle = (safeTicket.eventTitle || 'Event').toUpperCase();

    // Localisation avec pays
    const eventLocationRaw = safeTicket.eventLocation || 'Online';
    const pays = safeTicket.pays || safeTicket.eventPays || '';
    let locationDisplay = '';
    if (pays && eventLocationRaw && eventLocationRaw !== 'Online') {
        locationDisplay = pays + ', ' + eventLocationRaw;
    } else if (pays) {
        locationDisplay = pays;
    } else {
        locationDisplay = eventLocationRaw;
    }

    const purchaseDate = safeTicket.purchaseDate ? new Date(safeTicket.purchaseDate).toLocaleDateString('en-US') : 'N/A';
    const expiration = new Date(safeTicket.expiration_date || calculateTicketExpiration(safeTicket.eventDate));
    const expirationDate = !isNaN(expiration.getTime()) ? expiration.toLocaleDateString('en-US') : 'N/A';
    const ticketNumber = safeTicket.ticketNumber || 'N/A';
    const category = safeTicket.category || 'default';
    const ticketImage = ticketImages[category] || ticketImages['default'];
    // Classe de catégorie en minuscules pour correspondre aux sélecteurs CSS
    const categoryClass = 'ticket-category-' + category.toLowerCase();

    return '<div class="ticket-overlay-container ' + categoryClass + '" id="ticket-' + (safeTicket.id || 'unknown') + '">' +
        '<div class="ticket-overlay-bg">' +
            '<img src="' + ticketImage + '" alt="Official ticket" onerror="this.style.display=\'none\'; this.parentElement.style.background=\'#0a1628\';">' +
        '</div>' +
        '<div class="ticket-left line-1"><span class="ticket-value">' + escapeHtml(eventTitle) + '</span></div>' +
        '<div class="ticket-left line-2"><span class="ticket-value">' + escapeHtml(durationDisplay) + '</span></div>' +
        '<div class="ticket-left line-3"><span class="ticket-value">' + escapeHtml(dateFormatted) + '</span></div>' +
        '<div class="ticket-left line-4"><span class="ticket-value">' + escapeHtml(timeFormatted) + '</span></div>' +
        '<div class="ticket-left line-5"><span class="ticket-value">' + escapeHtml(locationDisplay) + '</span></div>' +
        '<div class="ticket-left line-6"><span class="ticket-value">' + escapeHtml(price) + '</span></div>' +
        '<div class="ticket-right line-1"><span class="ticket-value">' + escapeHtml(buyerName) + '</span></div>' +
        '<div class="ticket-right line-2"><span class="ticket-value">' + escapeHtml(userEmail) + '</span></div>' +
        '<div class="ticket-right line-3"><span class="ticket-value">' + escapeHtml(userPhone) + '</span></div>' +
        '<div class="ticket-right line-4"><span class="ticket-value">#' + escapeHtml(ticketIdShort) + '</span></div>' +
        '<div class="ticket-right line-5"><span class="ticket-value">' + escapeHtml(purchaseDate) + '</span></div>' +
        '<div class="ticket-right line-6"><span class="ticket-value">#' + escapeHtml(String(ticketNumber)) + '</span></div>' +
        '<div class="ticket-qr" id="qr-ticket-' + (safeTicket.id || 'unknown') + '"></div>' +
        '<div class="ticket-qr-id">' + escapeHtml(ticketIdShort) + '</div>' +
        '<div class="ticket-qr-date">' + escapeHtml(purchaseDate) + '<br>Expires: ' + escapeHtml(expirationDate) + '</div>' +
    '</div>';
}

function generateTicketQR(ticketId) {
    const container = document.getElementById('qr-ticket-' + ticketId);
    if (!container) return;
    const ticket = tickets.find(t => t.id === ticketId);
    if (!ticket) return;
    container.innerHTML = '';
    try {
        new QRCode(container, {
            text: ticket.qrCode || ticket.id,
            width: 78,
            height: 78,
            colorDark: "#0B1F5C",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    } catch(e) {
        container.innerHTML = '<span style="color:red;">QR Error</span>';
    }
}

function generateAllQRCodes() {
    document.querySelectorAll('.ticket-list-item .ticket-overlay-container').forEach(container => {
        const id = container.id.replace('ticket-', '');
        if (id) generateTicketQR(id);
    });
}

// ============================================================
// RENDER TICKETS – Inversé (plus récents en premier)
// ============================================================
function renderTickets() {
    const container = document.getElementById('ticketsList');
    if (!container) return;
    const validTickets = tickets.filter(t => t.status === 'Valid' && usedTickets.indexOf(t.id) === -1);
    // Trier par date d'achat décroissante (les plus récents en premier)
    validTickets.sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate));
    const uniqueTickets = [];
    const seenIds = new Set();
    for (const t of validTickets) {
        if (!seenIds.has(t.id)) { seenIds.add(t.id); uniqueTickets.push(t); }
    }
    if (uniqueTickets.length === 0) {
        container.innerHTML = '<p style="text-align:center;padding:2rem;color:var(--gray);">' + t('noActiveTickets') + '</p>';
        return;
    }
    let html = '';
    uniqueTickets.forEach(ticket => {
        html += '<div class="ticket-list-item">' + generateTicketHTML(ticket) +
            '<div class="ticket-actions-wrapper">' +
                '<button class="btn-action btn-pdf" onclick="downloadTicketPDF(\'' + ticket.id + '\')"><i class="fas fa-file-pdf"></i> PDF</button>' +
                '<button class="btn-action btn-png" onclick="downloadTicketPNG(\'' + ticket.id + '\')"><i class="fas fa-image"></i> PNG</button>' +
                '<button class="btn-action btn-share" onclick="shareTicket(\'' + ticket.id + '\')"><i class="fas fa-share-alt"></i> Share</button>' +
            '</div>' +
        '</div>';
    });
    container.innerHTML = html;
    setTimeout(() => {
        uniqueTickets.forEach(ticket => generateTicketQR(ticket.id));
        applyStaggeredAnimation('#ticketsList .ticket-list-item');
    }, 300);
}

// ============================================================
// RENDER HISTORY – Inversé (plus récents en premier)
// ============================================================
function renderHistory() {
    const container = document.getElementById('historyList');
    if (!container) return;
    const historyTickets = tickets.filter(t => t.status === 'Used' || t.status === 'Expired' || usedTickets.indexOf(t.id) !== -1);
    // Trier par date d'achat décroissante
    historyTickets.sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate));
    const uniqueHistory = [];
    const seenIds = new Set();
    for (const t of historyTickets) {
        if (!seenIds.has(t.id)) { seenIds.add(t.id); uniqueHistory.push(t); }
    }
    if (uniqueHistory.length === 0) {
        container.innerHTML = '<p style="text-align:center;padding:2rem;color:var(--gray);">' + t('noTicketHistory') + '</p>';
        return;
    }
    let html = '';
    uniqueHistory.forEach(ticket => {
        const isUsed = ticket.status === 'Used' || usedTickets.indexOf(ticket.id) !== -1;
        const badgeHtml = isUsed
            ? '<span class="badge-status badge-used">🟢 USED</span>'
            : '<span class="badge-status badge-expired">🔴 EXPIRED</span>';
        html += '<div class="ticket-list-item">' + generateTicketHTML(ticket) +
            '<div class="ticket-actions-wrapper">' +
                badgeHtml +
                '<button class="btn-action btn-pdf" onclick="downloadTicketPDF(\'' + ticket.id + '\')"><i class="fas fa-file-pdf"></i> PDF</button>' +
                '<button class="btn-action btn-png" onclick="downloadTicketPNG(\'' + ticket.id + '\')"><i class="fas fa-image"></i> PNG</button>' +
                '<button class="btn-action btn-share" onclick="shareTicket(\'' + ticket.id + '\')"><i class="fas fa-share-alt"></i> Share</button>' +
                '<button class="btn-action btn-delete" onclick="deleteHistoryTicket(\'' + ticket.id + '\')"><i class="fas fa-trash"></i> Delete</button>' +
            '</div>' +
        '</div>';
    });
    container.innerHTML = html;
    setTimeout(() => {
        uniqueHistory.forEach(ticket => generateTicketQR(ticket.id));
        applyStaggeredAnimation('#historyList .ticket-list-item');
    }, 300);
}

function deleteHistoryTicket(ticketId) {
    if (!confirm('Delete this ticket from history?')) return;
    tickets = tickets.filter(t => t.id !== ticketId);
    usedTickets = usedTickets.filter(id => id !== ticketId);
    saveTickets();
    saveUsedTickets();
    renderHistory();
    renderTickets();
    updateProfilePage();
    addNotification('Ticket deleted from history.', 'info');
}

// ============================================================
// EXPORT PNG ET PDF
// ============================================================
async function downloadTicketPNG(ticketId) {
    const ticketEl = document.getElementById('ticket-' + ticketId);
    if (!ticketEl) { alert('Ticket not found'); return; }
    showLoader('Generating PNG ticket...');
    try {
        const canvas = await html2canvas(ticketEl, {
            scale: 2.5, useCORS: true, logging: false,
            backgroundColor: '#0a1628', allowTaint: true,
            width: ticketEl.scrollWidth, height: ticketEl.scrollHeight
        });
        const link = document.createElement('a');
        link.download = 'BETIX_TICKET_' + ticketId.substring(0, 8) + '.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        hideLoader();
        addNotification('Ticket PNG downloaded successfully!', 'success');
    } catch (error) {
        console.error(error);
        alert('Error downloading PNG.');
        hideLoader();
    }
}

async function downloadTicketPDF(ticketId) {
    const ticketEl = document.getElementById('ticket-' + ticketId);
    if (!ticketEl) { alert('Ticket not found'); return; }
    showLoader('Generating PDF ticket...');
    try {
        const canvas = await html2canvas(ticketEl, {
            scale: 2.5, useCORS: true, logging: false,
            backgroundColor: '#0a1628', allowTaint: true,
            width: ticketEl.scrollWidth, height: ticketEl.scrollHeight
        });
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        doc.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
        doc.save('BETIX_TICKET_' + ticketId.substring(0, 8) + '.pdf');
        hideLoader();
        addNotification('Ticket PDF downloaded successfully!', 'success');
    } catch (error) {
        console.error(error);
        alert('Error downloading PDF.');
        hideLoader();
    }
}

function viewTicketWithImage(ticketId) {
    const ticket = tickets.find(t => t.id === ticketId);
    if (!ticket) { alert('Ticket not found'); return; }
    const modal = document.getElementById('eventDetailModal');
    const content = document.getElementById('eventDetailContent');
    content.innerHTML = generateTicketHTML(ticket);
    // Keep the detail modal outside transformed/page stacking contexts so it always
    // appears above the fixed Betix header, bottom navigation and chat launcher.
    if (modal && modal.parentElement !== document.body) document.body.appendChild(modal);
    modal.classList.add('show');
    modal.style.setProperty('display', 'flex', 'important');
    modal.style.setProperty('position', 'fixed', 'important');
    modal.style.setProperty('inset', '0', 'important');
    modal.style.setProperty('z-index', '2147483000', 'important');
    document.body.style.overflow = 'hidden';
    setTimeout(() => generateTicketQR(ticket.id), 300);
}
function viewTicketModal(ticketId) { viewTicketWithImage(ticketId); }

async function shareEvent(eventId) {
    const item = (events || []).find(e => String(e.id) === String(eventId));
    if (!item) { showToast('Share event', 'Event not found.', 'error'); return; }
    const url = new URL(window.location.href);
    url.hash = 'event-' + encodeURIComponent(String(item.id));
    const shareData = { title: item.title || 'Betix event', text: [item.title || 'Betix event', item.category || '', item.location || item.pays || item.country || ''].filter(Boolean).join(' · '), url: url.toString() };
    try {
        if (navigator.share) await navigator.share(shareData);
        else if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(shareData.url); showToast('Link copied', 'The event link has been copied.', 'success'); }
        else window.prompt('Copy this event link:', shareData.url);
    } catch (err) { if (err && err.name !== 'AbortError') { try { window.prompt('Copy this event link:', shareData.url); } catch (_) {} } }
}

function shareTicket(ticketId) {
    const ticket = tickets.find(t => t.id === ticketId);
    if (!ticket) return;
    if (navigator.share) {
        navigator.share({
            title: 'Ticket for ' + ticket.eventTitle,
            text: 'My ticket for ' + ticket.eventTitle + ' on Betix',
            url: window.location.href + '?ticket=' + ticket.id
        }).catch(() => {});
    } else {
        const url = window.location.href + '?ticket=' + ticket.id;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(url).then(() => {
                alert('Link copied to clipboard!');
            }).catch(() => {
                prompt('Copy this link:', url);
            });
        } else {
            prompt('Copy this link:', url);
        }
    }
}

// ============================================================
(function injectBetixManagementStyles(){if(document.getElementById('betix-management-fixes-style'))return;const style=document.createElement('style');style.id='betix-management-fixes-style';style.textContent=`
.event-purchase-actions{display:flex;gap:8px;align-items:stretch;margin-top:4px;width:100%}.event-purchase-actions .buy-btn-classic{flex:1;min-width:0}.event-purchase-actions .btn-share-event{flex:0 0 44px;width:44px;height:44px;border:1px solid #d1d5db;border-radius:50%;background:#fff;color:#111827;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px rgba(15,23,42,.12)}.event-purchase-actions .btn-share-event:hover{background:#0b1f5c;color:#fff;border-color:#0b1f5c}
.betix-admin-event-row{display:flex;align-items:center;gap:14px;padding:14px;margin:10px 0;border:1px solid #e5e7eb;border-radius:14px;background:#fff}.betix-admin-event-thumb{width:76px;height:76px;flex:0 0 76px;object-fit:cover;border-radius:10px;background:#f3f4f6}.betix-admin-event-thumb-empty{display:flex;align-items:center;justify-content:center;color:#0b1f5c;font-size:24px}.betix-admin-event-heading{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px}.betix-admin-sales{display:block;color:#059669;font-weight:700;margin-top:4px}.betix-admin-id{display:block;color:#6b7280;font-size:.72rem;margin-top:3px;overflow-wrap:anywhere}.betix-admin-empty{padding:24px;text-align:center;border:1px dashed #cbd5e1;border-radius:12px;background:#f8fafc;color:#475569}.betix-admin-empty p{margin:8px 0 0;font-size:.9rem}.betix-admin-event-row .event-info{min-width:0;flex:1}.betix-admin-event-row .event-actions{display:flex;flex-wrap:wrap;gap:6px;align-items:center}@media(max-width:640px){.betix-admin-event-row{align-items:flex-start;flex-wrap:wrap}.betix-admin-event-thumb{width:60px;height:60px;flex-basis:60px}.betix-admin-event-row .event-info{flex:1 1 calc(100% - 80px)}.betix-admin-event-row .event-actions{width:100%;padding-left:0}.betix-admin-event-row .event-actions button{flex:1;min-width:90px}}
`;document.head.appendChild(style);})();

// RENDER EVENT CARD
// ============================================================
function renderEventCard(event) {
    const avgRating = ratings.filter(r => r.eventId === event.id).reduce((a,r) => a + r.rating, 0) / (ratings.filter(r => r.eventId === event.id).length || 1);
    const dateEvent = new Date(event.date);
    const dateFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleDateString(currentLang || 'en', { month: 'short', day: 'numeric', year: 'numeric' }) : t('dateTbd');
    const timeFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleTimeString(currentLang || 'en', { hour: '2-digit', minute: '2-digit' }) : t('timeTbd');
    const fallbackImage = eventImagesList[event.category] || eventImagesList.Concert;
    const images = event.images && event.images.length > 0 ? event.images : [fallbackImage];
    
    let carouselHtml = '<div class="event-carousel-wrapper" id="carousel-wrapper-' + event.id + '">' +
        '<div class="event-carousel" id="carousel-' + event.id + '">' +
            '<div class="carousel-track" id="track-' + event.id + '">';
    images.forEach((img, idx) => {
        carouselHtml += '<div class="carousel-slide" data-index="' + idx + '"><img src="' + img + '" alt="' + escapeHtml(event.title) + ' - Image ' + (idx+1) + '" loading="lazy" onerror="this.src=\'' + fallbackImage + '\'"></div>';
    });
    carouselHtml += '</div>';
    if (images.length > 1) {
        carouselHtml += '<div class="carousel-dots" id="dots-' + event.id + '">';
        for (let i = 0; i < images.length; i++) {
            carouselHtml += '<span class="dot ' + (i === 0 ? 'active' : '') + '" data-index="' + i + '"></span>';
        }
        carouselHtml += '</div>' +
                         '<div class="carousel-counter" id="counter-' + event.id + '">1/' + images.length + '</div>';
    }
    carouselHtml += '</div></div>';
    let imageCountHtml = '';
    if (images.length > 1) {
        imageCountHtml = '<div class="image-count-badge"><i class="fas fa-images"></i> ' + images.length + ' ' + t('photos') + '</div>';
    }

    const countryFlag = countryFlags[event.pays || event.country] || '';
    const countryDisplay = event.pays || event.country || 'International';
    const locationDisplay = event.location ? ' · ' + escapeHtml(event.location) : '';
    let desc = event.description || '';
    let organizerDisplay = event.organizerName || event.organizer || 'Anonymous';
    if (organizerDisplay.length > 20) organizerDisplay = organizerDisplay.substring(0, 18) + '...';
    if (!organizerDisplay.startsWith('@')) organizerDisplay = '@' + organizerDisplay;

    const ratingStars = Array.from({ length: 5 }, (_, i) => i < Math.floor(avgRating) ? '★' : '☆').join('');
    const ratingDisplay = ratings.filter(r => r.eventId === event.id).length > 0 ? '<span class="stars">' + ratingStars + '</span> ' + avgRating.toFixed(1) + ' (' + ratings.filter(r => r.eventId === event.id).length + ')' : '';
    const remainingTickets = event.standardLeft !== undefined ? event.standardLeft : (event.standardSeats || 0);
    const eventEnded = isPastEvent(event);
    const buyButtonHtml = eventEnded
        ? '<button class="buy-btn-classic is-unavailable" type="button" disabled><i class="fas fa-calendar-times"></i> ' + t('eventEnded') + '</button>'
        : remainingTickets <= 0
            ? '<button class="buy-btn-classic is-unavailable" type="button" disabled><i class="fas fa-ticket-alt"></i> ' + t('soldOut') + '</button>'
            : '<button class="buy-btn-classic" type="button" onclick="event.stopPropagation(); openQuantityPopup(\'' + event.id + '\')">' + t('buyTicket') + '</button>';

    const totalInventory = Number(event.standardSeats ?? event.seatsTotal ?? 0);
    const remainingInventory = Math.max(0, Number(event.standardLeft ?? event.seatsLeft ?? 0));
    event.seatsTotal = totalInventory; event.seatsLeft = remainingInventory;
    const ticketsLabelHtml = '<div class="event-tickets-label"><span class="tickets-label-badge">' + t('tickets') + '</span><span class="ticket-type">' + remainingInventory + '/' + totalInventory + '</span></div>';
    const priceRightHtml = '<div class="event-price-right">' +
        '<span class="price-label-badge">' + t('price') + '</span>' +
        '<span class="price-amount-green">' + (event.price || 0).toFixed(6) + '</span>' +
        '<span class="price-currency-gray">Pi</span>' +
    '</div>';

    let durationDisplay = '';
    if (event.durationValue && event.durationUnit) {
        const unitLabels = {
            hours: event.durationValue === 1 ? t('hour') : t('hours'),
            days: event.durationValue === 1 ? t('day') : t('days'),
            weeks: event.durationValue === 1 ? t('week') : t('weeks'),
            months: event.durationValue === 1 ? t('month') : t('months'),
            years: event.durationValue === 1 ? t('year') : t('years')
        };
        durationDisplay = event.durationValue + ' ' + (unitLabels[event.durationUnit] || event.durationUnit);
    }

    const infoBoxHtml = '<div class="event-info-box">' +
        '<div class="event-location-line"><i class="fas fa-map-marker-alt" style="color:#F5B400;"></i> ' + countryFlag + ' ' + escapeHtml(countryDisplay) + locationDisplay + '</div>' +
        '<div class="event-datetime-line"><i class="fas fa-calendar-day" style="color:#F5B400;"></i> ' + dateFormatted + ' · <i class="fas fa-clock" style="color:#F5B400;"></i> ' + timeFormatted + (durationDisplay ? ' · <i class="fas fa-hourglass-half" style="color:#F5B400;"></i> ' + durationDisplay : '') + '</div>' +
    '</div>';

    return '<div class="event-card-classic" data-id="' + event.id + '">' +
        '<div class="poster-wrapper-classic">' +
            '<span class="category-badge-classic">' + escapeHtml(translateCategory(event.category)) + '</span>' + '<span class="event-demo-badge">' + t('demoEvent') + '</span>' +
            carouselHtml +
            imageCountHtml +
        '</div>' +
        '<div class="card-content-classic">' +
            '<div class="event-title-large">' + escapeHtml(event.title) + '</div>' +
            '<div class="event-description-full">' + escapeHtml(desc) + '</div>' +
            infoBoxHtml +
            '<div class="event-meta-row">' + (ratingDisplay ? '<div class="event-rating-classic">' + ratingDisplay + '</div>' : '') + '</div>' +
            '<div class="event-tickets-price-row">' + ticketsLabelHtml + priceRightHtml + '</div>' +
            '<div class="event-purchase-actions">' + buyButtonHtml +
            '<button type="button" class="btn-share-event" aria-label="' + escapeHtml(t('shareEvent')) + '" title="' + escapeHtml(t('shareEvent')) + '" onclick="event.stopPropagation(); shareEvent(\'' + String(event.id).replace(/'/g, '\\u0027') + '\')"><i class="fas fa-share-alt"></i></button></div>' +
            '<div class="event-organizer-classic"><span class="org-icon"><i class="fas fa-user"></i></span> ' + t('by') + ' <button type="button" class="betix-profile-link" onclick="event.stopPropagation();openProfileActionMenu(this,\'' + String(event.organizerPiUid || event.organizer || '').replace(/'/g, '\\u0027') + '\')">' + escapeHtml(organizerDisplay) + '</button></div>' +
        '</div>' +
    '</div>';
}

// ============================================================
// FONCTIONS DE MISE À JOUR DES INDICATEURS DE CARROUSEL
// ============================================================
function updateCarouselIndicators(track) {
    const wrapper = track.closest('.event-carousel-wrapper');
    if (!wrapper) return;
    const slides = track.querySelectorAll('.carousel-slide');
    const dots = wrapper.querySelectorAll('.carousel-dots .dot');
    const counter = wrapper.querySelector('.carousel-counter');
    if (slides.length === 0) return;
    const scrollLeft = track.scrollLeft;
    const slideWidth = slides[0].offsetWidth || 1;
    const activeIndex = Math.round(scrollLeft / slideWidth);
    const clampedIndex = Math.max(0, Math.min(activeIndex, slides.length - 1));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === clampedIndex));
    if (counter) {
        counter.textContent = (clampedIndex + 1) + '/' + slides.length;
    }
}

function initCarouselIndicators() {
    document.querySelectorAll('.event-carousel .carousel-track').forEach(track => {
        track.removeEventListener('scroll', track._scrollHandler);
        const handler = function() {
            if (!this._rafId) {
                this._rafId = requestAnimationFrame(() => {
                    updateCarouselIndicators(this);
                    this._rafId = null;
                });
            }
        };
        track._scrollHandler = handler;
        track.addEventListener('scroll', handler);
        setTimeout(() => updateCarouselIndicators(track), 100);
    });
}

// ============================================================
// HANDLE EVENT CARD CLICK
// ============================================================
function handleEventCardClick(e) {
    const card = e.target.closest('.event-card-classic');
    if (!card) return;
    const id = card.dataset.id;
    if (id) openEventDetails(id);
}

// ============================================================
// RENDER EVENTS BY CATEGORY
// ============================================================
function renderEventsByCategory() {
    const container = document.getElementById('eventsByCategory');
    if (!container) return;
    const filtered = events.filter(e => {
        if (isEventPast(e) || e.status === 'cancelled') return false;
        const title = String(e.title || '').toLowerCase();
        const location = String(e.location || '').toLowerCase();
        const matchCategory = currentFilter === 'All' || e.category === currentFilter;
        const matchCountry = currentCountryFilter === 'All' || (e.pays || e.country) === currentCountryFilter;
        const matchSearch = title.includes(searchQuery) || location.includes(searchQuery);
        return matchCategory && matchCountry && matchSearch;
    });
    if (filtered.length === 0) { container.innerHTML = '<p style="text-align:center;padding:2rem;color:var(--gray);">' + t('noEvents') + '</p>'; return; }
    const cats = ['Concert','Sport','Conference','Training','Cinema','Festival','Theatre','Dance','Exhibition','Gala','Seminar','Formation'];
    let html = '';
    if (currentFilter !== 'All') {
        html = '<div class="category-section"><div class="events-grid-centered">'; filtered.forEach(e => html += renderEventCard(e)); html += '</div></div>';
    } else cats.forEach(cat => { const catEvents = filtered.filter(e => e.category === cat); if (catEvents.length) { html += '<div class="category-section"><div class="category-header">' + cat + '</div><div class="events-grid-centered">'; catEvents.forEach(e => html += renderEventCard(e)); html += '</div></div>'; } });
    container.innerHTML = html;
    container.removeEventListener('click', handleEventCardClick); container.addEventListener('click', handleEventCardClick);
    setTimeout(() => { applyStaggeredAnimation('#eventsByCategory .events-grid-centered'); initCarouselIndicators(); }, 50);
}

// ============================================================
// OPEN EVENT DETAILS
// ============================================================
let openEventDetailsTimeout = null;

function openEventDetails(eventId) {
    const idStr = String(eventId);
    let event = events.find(e => String(e.id) === idStr);
    if (event) {
        _openEventDetails(event);
        return;
    }
    if (openEventDetailsTimeout) clearTimeout(openEventDetailsTimeout);
    openEventDetailsTimeout = setTimeout(async () => {
        try {
            const loaded = await loadEventsFromSupabase();
            if (loaded.length > 0) {
                events = loaded;
                localStorage.setItem('betix_events', JSON.stringify(events));
                renderEventsByCategory();
                const ev = events.find(e => String(e.id) === idStr);
                if (ev) _openEventDetails(ev);
                else alert(t('eventNotFound'));
            } else alert(t('eventNotFound'));
        } catch (error) {
            alert(t('eventNotFound'));
        }
        openEventDetailsTimeout = null;
    }, 300);
}

// ============================================================
// _openEventDetails (avec badges améliorés et police réduite)
// ============================================================
function _openEventDetails(event) {
    const modal = document.getElementById('eventDetailModal');
    const content = document.getElementById('eventDetailContent');
    const currentPage = pageHistory[pageHistory.length - 1] || 'home';
    if (currentPage !== 'eventDetail') pageHistory.push('eventDetail');

    const dateEvent = new Date(event.date);
    const dateFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleDateString(currentLang || 'en', { month: 'short', day: 'numeric', year: 'numeric' }) : t('dateTbd');
    const timeFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleTimeString(currentLang || 'en', { hour: '2-digit', minute: '2-digit' }) : t('timeTbd');
    const countryFlag = countryFlags[event.pays || event.country] || '';
    const countryDisplay = event.pays || event.country || 'International';
    const fallbackImage = eventImagesList[event.category] || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop';
    const images = event.images && event.images.length > 0 ? event.images : [fallbackImage];
    
    let carouselHtml = '';
    if (images.length > 0) {
        carouselHtml = '<div class="event-carousel-wrapper" id="carousel-wrapper-detail-' + event.id + '">' +
            '<div class="event-carousel" id="carousel-detail-' + event.id + '">' +
                '<div class="carousel-track" id="track-detail-' + event.id + '">';
        images.forEach(img => {
            carouselHtml += '<div class="carousel-slide"><img src="' + img + '" alt="Image" onerror="this.src=\'' + fallbackImage + '\'"></div>';
        });
        carouselHtml += '</div>';
        if (images.length > 1) {
            carouselHtml += '<div class="carousel-dots" id="dots-detail-' + event.id + '">';
            for (let d = 0; d < images.length; d++) {
                carouselHtml += '<span class="dot ' + (d === 0 ? 'active' : '') + '" data-index="' + d + '"></span>';
            }
            carouselHtml += '</div>' +
                             '<div class="carousel-counter" id="counter-detail-' + event.id + '">1/' + images.length + '</div>';
        }
        carouselHtml += '</div></div>';
    }

    let conditionsHtml = event.conditions ? (event.conditions.split('\n').filter(l => l.trim()).length ? '<ul>' + event.conditions.split('\n').filter(l => l.trim()).map(l => '<li>' + escapeHtml(l.trim()) + '</li>').join('') + '</ul>' : '<p>' + escapeHtml(event.conditions) + '</p>') : '<p>' + t('noConditions') + '</p>';

    let organizerDisplay = event.organizerName || event.organizer || 'Unknown';
    if (!organizerDisplay.startsWith('@')) organizerDisplay = '@' + organizerDisplay;

    let durationDisplay = '';
    if (event.durationValue && event.durationUnit) {
        const unitLabels = {
            hours: event.durationValue === 1 ? t('hour') : t('hours'),
            days: event.durationValue === 1 ? t('day') : t('days'),
            weeks: event.durationValue === 1 ? t('week') : t('weeks'),
            months: event.durationValue === 1 ? t('month') : t('months'),
            years: event.durationValue === 1 ? t('year') : t('years')
        };
        durationDisplay = event.durationValue + ' ' + (unitLabels[event.durationUnit] || event.durationUnit);
    }

    content.innerHTML = '<div class="event-detail-header">' +
        '<div class="event-detail-header-actions">' +
          '<button class="modal-close-detail" onclick="closeEventDetailModalAndGoBack()" title="' + t('close') + '"><i class="fas fa-times"></i></button>' +
        '</div>' +
        '<div class="event-detail-heading"><h2 class="detail-title">' + escapeHtml(event.title) + '</h2>' +
          '<div class="event-detail-tags"><span class="detail-category">' + escapeHtml(translateCategory(event.category)) + '</span>' + '<span class="event-demo-badge event-demo-badge-detail">' + t('demoEvent') + '</span>' + '</div>' +
        '</div>' +
    '</div>' +
    carouselHtml +
    '<div class="event-detail-body">' +
        (event.description ? '<div class="event-detail-about"><p>' + escapeHtml(event.description) + '</p></div>' : '') +
        '<div class="event-detail-grid">' +
            '<div class="grid-item"><span class="detail-field-label">' + t('location') + '</span><span class="detail-field-value"><i class="fas fa-map-marker-alt"></i> ' + countryFlag + ' ' + escapeHtml(countryDisplay) + (event.location ? ', ' + escapeHtml(event.location) : '') + '</span></div>' +
            '<div class="grid-item"><span class="detail-field-label">' + t('dateTime') + '</span><span class="detail-field-value"><i class="fas fa-calendar-day"></i> ' + dateFormatted + '</span></div>' +
            '<div class="grid-item"><span class="detail-field-label">Time</span><span class="detail-field-value"><i class="fas fa-clock"></i> ' + timeFormatted + '</span></div>' +
            (durationDisplay ? '<div class="grid-item"><span class="detail-field-label">' + t('duration') + '</span><span class="detail-field-value"><i class="fas fa-hourglass-half"></i> ' + durationDisplay + '</span></div>' : '') +
            '<div class="grid-item">' +
                '<span style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">' +
                    '<span class="price-label-badge" style="background:#0B1F5C; color:white; padding:1px 8px; border-radius:12px; font-weight:700; font-size:0.6rem;">' + t('priceLabel') + '</span>' +
                    '<span class="price-amount-green" style="color:#10b981; font-weight:800; font-size:0.85rem;">' + (event.price || 0).toFixed(6) + '</span>' +
                    '<span class="price-currency-gray" style="color:#6b7280; font-weight:700; font-size:0.85rem;">Pi</span>' +
                '</span>' +
            '</div>' +
            '<div class="grid-item">' +
                '<span style="display:flex; align-items:center; gap:4px;">' +
                    '<span class="tickets-label-badge" style="background:#ef4444; color:white; padding:1px 8px; border-radius:12px; font-weight:700; font-size:0.6rem;">' + t('ticketsLabel') + '</span>' +
                    '<span style="font-weight:600; color:#1a1a2e; font-size:0.85rem;">' + event.seatsLeft + '/' + event.seatsTotal + '</span>' +
                '</span>' +
            '</div>' +
        '</div>' +
        (event.conditions ? '<div class="event-detail-conditions"><h4>' + t('conditions') + '</h4>' + conditionsHtml + '</div>' : '') +
        '<div class="event-detail-meta">' +
            '<button type="button" class="betix-profile-link" onclick="openProfileActionMenu(this,\'' + String(event.organizerPiUid || event.organizer || '').replace(/'/g, '\\u0027') + '\')"><i class="fas fa-user"></i> ' + escapeHtml(organizerDisplay) + '</button>' +
        '</div>' +
    '</div>' +
    '<div class="event-detail-footer">' +
        '<button type="button" class="detail-buy-btn" id="detailBuyBtn"><i class="fas fa-ticket-alt"></i> ' + t('buyTicket') + '</button>' +
    '</div>';

    const detailBuyButton = document.getElementById('detailBuyBtn');
    if (detailBuyButton) detailBuyButton.onclick = function() {
        closeEventDetailModalAndGoBack();
        setTimeout(() => openQuantityPopup(event.id), 300);
    };

    modal.classList.add('show');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    loadOrganizerFollowState(event.organizerPiUid || event.organizer || '');
    setTimeout(() => { const body = document.querySelector('.event-detail-body'); if (body) body.scrollTop = 0; }, 100);

    const track = document.getElementById('track-detail-' + event.id);
    if (track) {
        track.removeEventListener('scroll', track._scrollHandler);
        const handler = function() {
            if (!this._rafId) {
                this._rafId = requestAnimationFrame(() => {
                    updateCarouselIndicators(this);
                    this._rafId = null;
                });
            }
        };
        track._scrollHandler = handler;
        track.addEventListener('scroll', handler);
        track.querySelectorAll('.carousel-slide img').forEach((img, index) => {
            img.style.pointerEvents = 'auto';
            img.style.cursor = 'zoom-in';
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', 'View image ' + (index + 1) + ' of ' + images.length);
            img.addEventListener('click', () => openEventImageViewer(images, index));
        });
        setTimeout(() => updateCarouselIndicators(track), 100);
    }
}

// Full-screen event photo viewer. Every image attached to the publication is navigable.
let eventImageViewerIndex = 0;
let eventImageViewerItems = [];
function openEventImageViewer(items, startIndex) {
    eventImageViewerItems = Array.isArray(items) ? items.filter(Boolean) : [];
    if (!eventImageViewerItems.length) return;
    eventImageViewerIndex = Math.max(0, Math.min(Number(startIndex) || 0, eventImageViewerItems.length - 1));
    let viewer = document.getElementById('betixEventImageViewer');
    if (!viewer) {
        viewer = document.createElement('div');
        viewer.id = 'betixEventImageViewer';
        viewer.className = 'betix-event-image-viewer';
        viewer.innerHTML = '<button type="button" class="betix-gallery-close" aria-label="Close"><i class="fas fa-times"></i></button>' +
          '<button type="button" class="betix-gallery-prev" aria-label="Previous image"><i class="fas fa-chevron-left"></i></button>' +
          '<img class="betix-gallery-image" alt="Event photo">' +
          '<button type="button" class="betix-gallery-next" aria-label="Next image"><i class="fas fa-chevron-right"></i></button>' +
          '<div class="betix-gallery-counter"></div>';
        document.body.appendChild(viewer);
        viewer.querySelector('.betix-gallery-close').addEventListener('click', closeEventImageViewer);
        viewer.querySelector('.betix-gallery-prev').addEventListener('click', () => stepEventImageViewer(-1));
        viewer.querySelector('.betix-gallery-next').addEventListener('click', () => stepEventImageViewer(1));
        viewer.addEventListener('click', e => { if (e.target === viewer) closeEventImageViewer(); });
    }
    updateEventImageViewer();
    viewer.classList.add('is-open');
    document.addEventListener('keydown', handleEventImageViewerKeydown);
}
function updateEventImageViewer() {
    const viewer = document.getElementById('betixEventImageViewer');
    if (!viewer || !eventImageViewerItems.length) return;
    viewer.querySelector('.betix-gallery-image').src = eventImageViewerItems[eventImageViewerIndex];
    viewer.querySelector('.betix-gallery-counter').textContent = (eventImageViewerIndex + 1) + ' / ' + eventImageViewerItems.length;
    viewer.querySelector('.betix-gallery-prev').hidden = eventImageViewerItems.length < 2;
    viewer.querySelector('.betix-gallery-next').hidden = eventImageViewerItems.length < 2;
}
function stepEventImageViewer(direction) {
    if (!eventImageViewerItems.length) return;
    eventImageViewerIndex = (eventImageViewerIndex + direction + eventImageViewerItems.length) % eventImageViewerItems.length;
    updateEventImageViewer();
}
function closeEventImageViewer() {
    const viewer = document.getElementById('betixEventImageViewer');
    if (viewer) viewer.classList.remove('is-open');
    document.removeEventListener('keydown', handleEventImageViewerKeydown);
}
function handleEventImageViewerKeydown(e) {
    if (e.key === 'Escape') closeEventImageViewer();
    if (e.key === 'ArrowLeft') stepEventImageViewer(-1);
    if (e.key === 'ArrowRight') stepEventImageViewer(1);
}

// ============================================================
// CLOSE DETAIL MODAL
// ============================================================
function closeEventDetailModalAndGoBack() {
    const modal = document.getElementById('eventDetailModal');
    if (modal) { modal.classList.remove('show'); modal.style.display = 'none'; document.body.style.overflow = ''; }
    setTimeout(() => {
        if (pageHistory.length > 1) { pageHistory.pop(); showPage(pageHistory[pageHistory.length - 1] || 'home'); } else showPage('home');
    }, 50);
}

// ============================================================
// HERO SLIDER
// ============================================================
function initHeroSlider() {
    const slidesContainer = document.getElementById('heroSlides');
    if (!slidesContainer) return;
    slidesContainer.innerHTML = '';
    heroSlides.forEach((slide, index) => {
        const div = document.createElement('div');
        div.className = 'hero-slide' + (index === 0 ? ' active' : '');
        div.innerHTML = '<div class="hero-slide-bg" style="background-image: url(\'' + slide.image + '\');"></div>';
        slidesContainer.appendChild(div);
    });
    const dotsContainer = document.getElementById('heroDots');
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        heroSlides.forEach((slide, i) => {
            const dot = document.createElement('button');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('data-index', i);
            dot.addEventListener('click', function() { const idx = parseInt(this.getAttribute('data-index')); stopAutoPlay(); goToSlide(idx); setTimeout(startAutoPlay, 3000); });
            dotsContainer.appendChild(dot);
        });
    }
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dots .dot');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    let currentIndex = 0;
    const totalSlides = heroSlides.length;
    let autoPlayInterval = null;
    let isTransitioning = false;
    function goToSlide(index) {
        if (isTransitioning || totalSlides === 0) return;
        isTransitioning = true;
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentIndex = index;
        slidesContainer.style.transition = 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        slidesContainer.style.transform = 'translateX(' + (-currentIndex * 100) + '%)';
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === currentIndex) {
                slide.classList.add('active');
                const bg = slide.querySelector('.hero-slide-bg');
                if (bg) { bg.style.transition = 'none'; bg.style.transform = 'scale(1.05)'; setTimeout(() => { bg.style.transition = 'transform 8s ease'; bg.style.transform = 'scale(1)'; }, 50); }
            }
        });
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
        setTimeout(() => { isTransitioning = false; }, 750);
    }
    function nextSlide() { if (totalSlides > 0) goToSlide(currentIndex + 1); }
    function prevSlide() { if (totalSlides > 0) goToSlide(currentIndex - 1); }
    function startAutoPlay() {
        stopAutoPlay();
        if (totalSlides > 1) autoPlayInterval = setInterval(() => { if (!isTransitioning) nextSlide(); }, 4000);
    }
    function stopAutoPlay() { if (autoPlayInterval) { clearInterval(autoPlayInterval); autoPlayInterval = null; } }
    if (prevBtn) prevBtn.onclick = function() { stopAutoPlay(); prevSlide(); setTimeout(startAutoPlay, 3000); };
    if (nextBtn) nextBtn.onclick = function() { stopAutoPlay(); nextSlide(); setTimeout(startAutoPlay, 3000); };
    const hero = document.querySelector('.hero');
    if (hero) { hero.onmouseenter = stopAutoPlay; hero.onmouseleave = startAutoPlay; }
    startAutoPlay();
}

function filterByCountry(country) { currentCountryFilter = country; renderEventsByCategory(); }

// ============================================================
// ADMIN CAROUSEL
// ============================================================
function renderAdminSlides() {
    const container = document.getElementById('adminSlidesList');
    if (!container) return;
    if (heroSlides.length === 0) { container.innerHTML = '<p style="color: var(--gray); text-align:center; padding:20px;">No images in carousel</p>'; return; }
    container.innerHTML = heroSlides.map((slide, index) =>
        '<div class="admin-slide-item"><img src="' + slide.image + '" class="slide-preview" onerror="this.style.display=\'none\'"><div class="slide-info"><h4>Image ' + (index+1) + '</h4></div><div class="slide-actions"><button class="delete-btn" onclick="adminDeleteSlide(' + index + ')">Delete</button></div></div>'
    ).join('');
}

function adminShowSlideForm(index) {
    const container = document.getElementById('adminSlideFormContainer');
    container.style.display = 'block';
    document.getElementById('adminEditSlideIndex').value = index >= 0 ? index : -1;
    document.getElementById('adminSlideImageInput').value = '';
    document.getElementById('adminSlidePreview').style.display = 'none';
    document.getElementById('adminSlidePreview').src = '';
    document.getElementById('adminUploadBox').classList.remove('has-image');
    container.scrollIntoView({ behavior: 'smooth' });
}

async function adminSaveSlide() {
    const imageInput = document.getElementById('adminSlideImageInput');
    const editIndex = document.getElementById('adminEditSlideIndex');
    let imageData = null;
    if (imageInput.files && imageInput.files[0]) {
        const file = imageInput.files[0];
        if (!file.type.startsWith('image/')) { alert('Please select an image'); return; }
        if (file.size > 5 * 1024 * 1024) { alert('Image too large (max 5MB)'); return; }
        const compressedData = await compressImage(file);
        const url = await uploadHeroImage(compressedData, 'slide_' + Date.now());
        if (!url) { alert('Error uploading image'); return; }
        imageData = url;
    } else {
        const index = parseInt(editIndex.value);
        if (index >= 0 && index < heroSlides.length) imageData = heroSlides[index].image;
        else { alert('Please select an image'); return; }
    }
    const slideData = { image: imageData, badge: '', title: 'Slide', description: '' };
    const indexToSave = parseInt(editIndex.value);
    if (indexToSave >= 0 && indexToSave < heroSlides.length) slideData.id = heroSlides[indexToSave].id;
    const saved = await saveHeroSlideToSupabase(slideData, indexToSave);
    if (!saved) { alert('Error saving slide'); return; }
    await loadHeroSlides();
    adminCancelSlideForm();
    alert('Slide saved successfully!');
}

async function adminDeleteSlide(index) {
    if (!confirm('Delete this carousel image?')) return;
    const slide = heroSlides[index];
    if (!slide) return;
    const deleted = await deleteHeroSlideFromSupabase(slide.id);
    if (!deleted) { alert('Error deleting slide'); return; }
    await loadHeroSlides();
    addAdminLog('Slide deleted', 'Image deleted');
}

function adminCancelSlideForm() {
    document.getElementById('adminSlideFormContainer').style.display = 'none';
    document.getElementById('adminEditSlideIndex').value = '-1';
    document.getElementById('adminSlideImageInput').value = '';
    document.getElementById('adminSlidePreview').style.display = 'none';
    document.getElementById('adminSlidePreview').src = '';
    document.getElementById('adminUploadBox').classList.remove('has-image');
}

// ============================================================
// PROFIL – FORMULAIRE AVEC REVUE ET PERSISTANCE (CORRIGÉ)
// ============================================================
let profileDataForReview = {};
let isEditingProfile = false;

function populateProfileCountrySelect() {
    const select = document.getElementById('profileCountry');
    if (!select) return;
    select.innerHTML = '<option value="">' + t('chooseCountry') + '</option>';
    countriesList.forEach(country => {
        if (country === 'All') return;
        const flag = countryFlags[country] || '';
        const option = document.createElement('option');
        option.value = country;
        option.textContent = flag + ' ' + (country === 'All' ? t('allCountries') : localizedCountryName(country));
        select.appendChild(option);
    });
}

function populateProfileForm() {
    const firstName = document.getElementById('profileFirstName');
    const lastName = document.getElementById('profileLastName');
    const country = document.getElementById('profileCountry');
    const address = document.getElementById('profileAddress');
    const email = document.getElementById('profileEmail');
    const phone = document.getElementById('profilePhone');
    
    if (firstName) firstName.value = currentUser.first_name || '';
    if (lastName) lastName.value = currentUser.last_name || '';
    if (country) country.value = currentUser.country || '';
    if (address) address.value = currentUser.address || '';
    if (email) email.value = currentUser.email || '';
    if (phone) phone.value = currentUser.phone_number || '';
    
    // Mettre à jour les statuts de vérification
    if (currentUser.email && currentUser.email.trim()) {
        document.getElementById('emailVerificationStatus').innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Verified</span>';
        document.getElementById('verifyEmailBtn').classList.add('verified');
    } else {
        document.getElementById('emailVerificationStatus').innerHTML = '';
        document.getElementById('verifyEmailBtn').classList.remove('verified');
    }
    if (currentUser.phone_number && currentUser.phone_number.trim()) {
        document.getElementById('phoneVerificationStatus').innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Verified</span>';
        document.getElementById('verifyPhoneBtn').classList.add('verified');
    } else {
        document.getElementById('phoneVerificationStatus').innerHTML = '';
        document.getElementById('verifyPhoneBtn').classList.remove('verified');
    }

    // Mettre à jour le mode édition
    const complete = checkProfileComplete().complete;
    enableEditMode(!complete);
}

async function loadProfileData() {
    const piUid = currentUser.piUid || currentUser.wallet;
    if (!piUid) {
        console.warn('No piUid, cannot load profile data.');
        return;
    }
    console.log('Loading profile for piUid:', piUid);
    try {
        const { data, error } = await supabaseClient
            .from('users')
            .select('first_name, last_name, country, address, email, phone_number, bio, created_at, profile_completed, profile_reminder_shown')
            .eq('pi_uid', piUid)
            .single();
        if (error) {
            if (error.code === 'PGRST116') {
                console.log('No profile found. It will be created on first save.');
                const backup = localStorage.getItem('betix_profile_backup');
                if (backup) {
                    try {
                        const backupData = JSON.parse(backup);
                        console.log('Restoring profile from backup:', backupData);
                        Object.assign(currentUser, backupData);
                        saveUser();
                        populateProfileForm();
                        updateUserInfo();
                        updateProfilePage();
                        localStorage.removeItem('betix_profile_backup');
                        enableEditMode(true);
                        return;
                    } catch(e) {}
                }
                enableEditMode(true);
                return;
            }
            throw error;
        }
        if (data) {
            console.log('Profile loaded from Supabase:', data);
            const fields = ['first_name', 'last_name', 'country', 'address', 'email', 'phone_number', 'bio'];
            let hasNewData = false;
            fields.forEach(f => {
                if (data[f] !== undefined && data[f] !== null && data[f].trim) {
                    const val = data[f].trim();
                    if (val) {
                        currentUser[f] = val;
                        hasNewData = true;
                    }
                }
            });
            currentUser.profile_completed = data.profile_completed === true;
            if (data.created_at) currentUser.memberSince = new Date(data.created_at).toLocaleDateString();
            currentUser.profile_reminder_shown = data.profile_reminder_shown === true;
            
            saveUser();
            populateProfileForm();
            updateUserInfo();
            updateProfilePage();
            
            localStorage.removeItem('betix_profile_backup');
            
            const complete = checkProfileComplete().complete;
            enableEditMode(!complete);
            return;
        } else {
            enableEditMode(true);
        }
    } catch (error) {
        console.error('Error loading profile:', error);
        const backup = localStorage.getItem('betix_profile_backup');
        if (backup) {
            try {
                const backupData = JSON.parse(backup);
                console.log('Restoring from backup due to error:', backupData);
                Object.assign(currentUser, backupData);
                saveUser();
                populateProfileForm();
                updateUserInfo();
                updateProfilePage();
                localStorage.removeItem('betix_profile_backup');
                enableEditMode(true);
                return;
            } catch(e) {}
        }
        enableEditMode(true);
    }
}

function enableEditMode(edit) {
    const inputs = document.querySelectorAll('#profileForm input, #profileForm select');
    const saveBtn = document.getElementById('saveProfileBtn');
    const editBtn = document.getElementById('editProfileBtn');
    inputs.forEach(inp => inp.disabled = !edit);
    if (edit) {
        saveBtn.style.display = 'inline-block';
        editBtn.style.display = 'none';
        document.getElementById('emailVerificationStatus').innerHTML = '';
        document.getElementById('phoneVerificationStatus').innerHTML = '';
        document.querySelectorAll('.verify-btn').forEach(btn => btn.classList.remove('verified'));
    } else {
        saveBtn.style.display = 'none';
        editBtn.style.display = 'inline-block';
        if (currentUser.email && currentUser.email.trim()) {
            document.getElementById('emailVerificationStatus').innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Verified</span>';
            document.getElementById('verifyEmailBtn').classList.add('verified');
        }
        if (currentUser.phone_number && currentUser.phone_number.trim()) {
            document.getElementById('phoneVerificationStatus').innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Verified</span>';
            document.getElementById('verifyPhoneBtn').classList.add('verified');
        }
    }
}

function fillProfileReview() {
    const firstName = document.getElementById('profileFirstName').value.trim();
    const lastName = document.getElementById('profileLastName').value.trim();
    const country = document.getElementById('profileCountry').value;
    const address = document.getElementById('profileAddress').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    const phone = document.getElementById('profilePhone').value.trim();

    profileDataForReview = { firstName, lastName, country, address, email, phone };

    const content = document.getElementById('profileReviewContent');
    if (!content) return;
    const reviewValue = value => escapeHtml(value || '—');
    content.innerHTML = '<div class="review-item"><span class="review-label">First Name</span><span class="review-value">' + reviewValue(firstName) + '</span></div>' +
        '<div class="review-item"><span class="review-label">Last Name</span><span class="review-value">' + reviewValue(lastName) + '</span></div>' +
        '<div class="review-item"><span class="review-label">Country</span><span class="review-value">' + reviewValue(country) + '</span></div>' +
        '<div class="review-item"><span class="review-label">Address</span><span class="review-value">' + reviewValue(address) + '</span></div>' +
        '<div class="review-item"><span class="review-label">Email</span><span class="review-value">' + reviewValue(email) + '</span></div>' +
        '<div class="review-item"><span class="review-label">Phone</span><span class="review-value">' + reviewValue(phone) + '</span></div>';
}

function openProfileReview() {
    const firstName = document.getElementById('profileFirstName').value.trim();
    const lastName = document.getElementById('profileLastName').value.trim();
    if (!firstName || !lastName) {
        alert('First name and last name are required.');
        return;
    }
    fillProfileReview();
    document.getElementById('profileReviewModal').classList.add('show');
    document.getElementById('profileReviewLoading').style.display = 'none';
    document.getElementById('profileReviewConfirmBtn').style.display = 'inline-block';
    document.getElementById('profileReviewEditBtn').style.display = 'inline-block';
}

function closeProfileReview() {
    document.getElementById('profileReviewModal').classList.remove('show');
}

async function confirmProfileSave() {
    const data = profileDataForReview;
    if (!data.firstName || !data.lastName) {
        alert('First name and last name are required.');
        return;
    }
    if (data.email && !data.email.includes('@')) {
        alert('Please enter a valid email address.');
        return;
    }

    document.getElementById('profileReviewConfirmBtn').style.display = 'none';
    document.getElementById('profileReviewEditBtn').style.display = 'none';
    document.getElementById('profileReviewLoading').style.display = 'block';

    await new Promise(resolve => setTimeout(resolve, 1500));

    const piUid = currentUser.piUid || currentUser.wallet;
    if (!piUid) {
        alert('Please connect your Pi account first.');
        closeProfileReview();
        return;
    }

    try {
        const updates = {
            first_name: data.firstName,
            last_name: data.lastName,
            country: data.country,
            address: data.address,
            email: data.email,
            phone_number: data.phone,
            profile_completed: true,
            profile_reminder_shown: true,
            updated_at: new Date().toISOString()
        };
        const { error } = await supabaseClient.from('users').update(updates).eq('pi_uid', piUid);
        if (error) throw error;

        Object.assign(currentUser, {
            first_name: data.firstName,
            last_name: data.lastName,
            country: data.country,
            address: data.address,
            email: data.email,
            phone_number: data.phone,
            profile_completed: true,
            profile_reminder_shown: true
        });
        saveUser();
        await loadProfileData();
        await syncUserToSupabase();

        closeProfileReview();
        const msg = document.getElementById('profileSaveMessage');
        msg.innerHTML = '<div style="background:#f0fdf4; border:1px solid #10b981; border-radius:12px; padding:16px; display:flex; align-items:center; gap:12px;">' +
            '<i class="fas fa-check-circle" style="color:#10b981; font-size:1.5rem;"></i>' +
            '<div>' +
                '<strong style="color:#1a1a2e;">Profile Updated Successfully!</strong>' +
                '<p style="margin:4px 0 0; font-size:0.85rem; color:#4b5563;">Your information has been saved and is now up to date.</p>' +
            '</div>' +
        '</div>';
        setTimeout(() => { msg.innerHTML = ''; }, 5000);

        updateUserInfo();
        updateProfilePage();
        enableEditMode(false);
    } catch (error) {
        alert('Error saving profile: ' + error.message);
        closeProfileReview();
    }
}

function verifyEmail() {
    const email = document.getElementById('profileEmail').value.trim();
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address.');
        return;
    }
    const code = Math.floor(100000 + Math.random() * 900000);
    alert('A verification code has been sent to ' + email + '.\nCode: ' + code + ' (demo)');
    document.getElementById('emailVerificationStatus').innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Verified</span>';
    document.getElementById('verifyEmailBtn').classList.add('verified');
}

function verifyPhone() {
    const phone = document.getElementById('profilePhone').value.trim();
    if (!phone || phone.length < 6) {
        alert('Please enter a valid phone number.');
        return;
    }
    const code = Math.floor(100000 + Math.random() * 900000);
    alert('A verification code has been sent to ' + phone + '.\nCode: ' + code + ' (demo)');
    document.getElementById('phoneVerificationStatus').innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Verified</span>';
    document.getElementById('verifyPhoneBtn').classList.add('verified');
}

// ============================================================
// QUANTITY POPUP ET ACHAT
// ============================================================
let isPurchaseRequestInProgress = false;

function isPastEvent(event) {
    const date = new Date(event && event.date);
    return !isNaN(date.getTime()) && date.getTime() < Date.now();
}

function setPurchaseFeedback(message, type) {
    const feedback = document.getElementById('purchaseFeedback');
    if (!feedback) return;
    feedback.textContent = message || '';
    feedback.className = 'purchase-feedback' + (type ? ' is-' + type : '');
}

function resetPurchaseButton() {
    isPurchaseRequestInProgress = false;
    const button = document.getElementById('confirmBuyBtn');
    if (button) {
        button.disabled = false;
        button.innerHTML = '<i class="fas fa-lock"></i> Confirm purchase';
    }
}

function openQuantityPopup(eventId) {
    if (!requireLogin()) return;
    if (!requireProfileComplete()) return;
    const event = events.find(e => e.id === eventId);
    if (!event) { alert(t('eventNotFound')); return; }
    if (isPastEvent(event)) { openPastEventPopup(); return; }
    if (!piUser && !currentUser.wallet) { alert(t('pleaseConnect')); connectToPi(); return; }
    const standardLeft = event.standardLeft !== undefined ? event.standardLeft : (event.standardSeats || 0);
    if (standardLeft <= 0) { alert('All tickets are sold out for this event'); return; }
    selectedEventForPurchase = event;
    const popup = document.getElementById('quantityPopup');
    const titleEl = document.getElementById('quantityEventTitle');
    const maxInfo = document.getElementById('maxQuantityInfo');
    const quantityInput = document.getElementById('ticketQuantity');
    if (titleEl) titleEl.textContent = event.title;
    if (quantityInput) { quantityInput.value = 1; quantityInput.min = 1; quantityInput.max = Math.min(standardLeft, 10); }
    if (maxInfo) maxInfo.textContent = 'Maximum: ' + Math.min(standardLeft, 10) + ' ticket(s) available';
    resetPurchaseButton();
    setPurchaseFeedback('Secure payment with Pi Wallet', 'info');
    updateTicketTotal();
    popup.classList.add('show');
}

function closeQuantityPopup() {
    document.getElementById('quantityPopup').classList.remove('show');
    selectedEventForPurchase = null;
    setPurchaseFeedback('', '');
}

function updateQuantity(delta) {
    const input = document.getElementById('ticketQuantity');
    if (!input) return;
    let val = parseInt(input.value) || 1;
    const maxVal = parseInt(input.max) || 10;
    val = Math.min(Math.max(val + delta, 1), maxVal);
    input.value = val;
    updateTicketTotal();
}

function updateTicketTotal() {
    const input = document.getElementById('ticketQuantity');
    const subtotalDisplay = document.getElementById('subtotalDisplay');
    const serviceFeeDisplay = document.getElementById('serviceFeeDisplay');
    const totalDisplay = document.getElementById('totalPriceDisplay');
    if (!input || !totalDisplay || !selectedEventForPurchase) return;
    const maxQuantity = parseInt(input.max) || 10;
    const qty = Math.min(Math.max(parseInt(input.value) || 1, 1), maxQuantity);
    input.value = qty;
    const price = selectedEventForPurchase.price || 0;
    const subtotal = qty * price;
    const serviceFeePercent = appSettings.serviceFeePercent || 2;
    const serviceFee = subtotal * (serviceFeePercent / 100);
    const total = subtotal + serviceFee;
    if (subtotalDisplay) subtotalDisplay.textContent = subtotal.toFixed(6) + ' Pi';
    if (serviceFeeDisplay) serviceFeeDisplay.textContent = serviceFee.toFixed(6) + ' Pi';
    if (totalDisplay) totalDisplay.textContent = total.toFixed(6) + ' Pi';
}

async function confirmPurchaseFromPopup() {
    if (isPurchaseRequestInProgress) return;
    if (!selectedEventForPurchase) { alert('No event selected'); return; }
    const quantityInput = document.getElementById('ticketQuantity');
    const quantity = parseInt(quantityInput.value) || 1;
    if (quantity < 1) { alert('Please select at least 1 ticket'); return; }
    const availableSeats = selectedEventForPurchase.standardLeft !== undefined ? selectedEventForPurchase.standardLeft : (selectedEventForPurchase.standardSeats || 0);
    if (quantity > availableSeats) { alert('No seats available. Remaining: ' + availableSeats); return; }
    if (quantity > 10) { alert('Maximum 10 tickets per purchase'); return; }
    isPurchaseRequestInProgress = true;
    const button = document.getElementById('confirmBuyBtn');
    if (button) { button.disabled = true; button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening Pi Wallet…'; }
    setPurchaseFeedback('Connecting securely to Pi Wallet…', 'info');
    await confirmPurchase(selectedEventForPurchase.id, quantity);
}

// ============================================================
// CONFIRMATION D'ACHAT
// ============================================================
const processingTransactions = new Set();
let confirmPurchaseResolve = null;

function openConfirmPurchasePopup(title, subtotal, serviceFee, total) { return Promise.resolve(false); }
function closeConfirmPurchasePopup() {}

async function confirmPurchase(eventId, quantity) {
    const event = events.find(e => e.id === eventId);
    if (!event) { alert(t('eventNotFound')); return; }
    const eventDate = new Date(event.date);
    if (eventDate < new Date()) {
        closeQuantityPopup();
        openPastEventPopup();
        resetPurchaseButton();
        return;
    }
    const price = event.price || 0;
    const availableSeats = event.standardLeft !== undefined ? event.standardLeft : (event.standardSeats || 0);
    if (quantity > availableSeats) {
        alert('No seats available. Remaining: ' + availableSeats);
        return;
    }
    const subtotal = quantity * price;
    const serviceFeePercent = appSettings.serviceFeePercent || 2;
    const serviceFee = subtotal * (serviceFeePercent / 100);
    const totalPrice = subtotal + serviceFee;

    const confirmBtn = document.getElementById('confirmBuyBtn');
    if (confirmBtn) { confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting…'; confirmBtn.disabled = true; }

    try {
        if (!await ensurePiSDKReady() || typeof Pi === 'undefined') {
            alert('Pi SDK not available. Please use Pi Browser.');
            resetPurchaseButton();
            return;
        }
        if (!piUser || !piUser.username) {
            alert('Please connect your Pi account first.');
            resetPurchaseButton();
            openBetixAuthGate('Please connect with Pi before purchasing a ticket.');
            return;
        }

        // Request the Pi payments scope only when the user starts a purchase.
        if (!piPaymentScopeReady) {
            setPurchaseFeedback('Authorizing Pi payments…', 'info');
            const paymentAuth = await Pi.authenticate(['username', 'payments'], onIncompletePaymentFound);
            if (!paymentAuth?.user?.username) {
                throw new Error('Pi payment authorization was not completed.');
            }
            piUser = paymentAuth.user;
            saveBetixPiAuthSession(paymentAuth);
            piPaymentScopeReady = true;
            currentUser.wallet = paymentAuth.user.username;
            currentUser.piUid = paymentAuth.user.username;
            currentUser.name = paymentAuth.user.username;
            saveUser();
            updateUserInfo();
            updateConnectButtons();
        }

        closeQuantityPopup();
        setPurchaseFeedback('Waking up the secure payment server…', 'info');
        if (!await warmPiBackend()) {
            throw new Error('Betix payment server is not responding. No payment was started. ' + (betixBackendWakeError || 'Health check failed.') + '. Please retry.');
        }
        setPurchaseFeedback('Opening Pi Wallet…', 'info');

        const payment = await Pi.createPayment({
            amount: totalPrice,
            memo: quantity + ' ticket(s): ' + event.title + ' (incl. service fee)',
            metadata: { eventId: event.id, eventTitle: event.title, quantity, subtotal, serviceFee }
        }, {
            onReadyForServerApproval: async function(paymentId) {
                localStorage.setItem('betix_pending_payment', String(paymentId));
                setPurchaseFeedback('Waiting for Betix server approval…', 'info');
                let response;
                try {
                    response = await fetchWithTimeout(BACKEND_URL + '/api/pi/approve', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ paymentId })
                    }, 20000);
                } catch (e) {
                    localStorage.removeItem('betix_pending_payment');
                    resetPurchaseButton();
                    throw new Error(e.name === 'AbortError'
                        ? 'Betix server approval timed out. Check the backend service.'
                        : 'Cannot reach Betix payment server: ' + e.message);
                }
                if (!response.ok) {
                    const detail = await response.text().catch(() => '');
                    localStorage.removeItem('betix_pending_payment');
                    resetPurchaseButton();
                    throw new Error('Payment approval rejected (' + response.status + '): ' + detail.slice(0, 200));
                }
                setPurchaseFeedback('Payment approved. Waiting for blockchain confirmation…', 'info');
            },
            onReadyForServerCompletion: async function(paymentId, txid) {
                let piPaymentCompleted = false;
                let ticketsAdded = [];
                if (processingTransactions.has(txid)) {
                    console.log('Transaction already in progress:', txid);
                    return;
                }
                processingTransactions.add(txid);
                try {
                    const completionResponse = await fetchWithTimeout(BACKEND_URL + '/api/pi/complete', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ paymentId, txid })
                    }, 25000);
                    if (!completionResponse.ok) {
                        const detail = await completionResponse.text().catch(() => '');
                        throw new Error('Payment completion failed (' + completionResponse.status + '): ' + detail.slice(0, 200));
                    }
                    // Pi backend has confirmed completion. From here on, failures in
                    // Supabase synchronization must never be reported as a failed payment.
                    piPaymentCompleted = true;
                    localStorage.removeItem('betix_pending_payment');
                    const existingTickets = tickets.filter(t => t.transactionId === txid);
                    if (existingTickets.length > 0) {
                        openTransactionProcessedPopup(5);
                        showPage('tickets');
                        processingTransactions.delete(txid);
                        resetPurchaseButton();
                        return;
                    }
                    const userIdentifier = currentUser.piUid || currentUser.wallet;
                    if (userIdentifier) {
                        let supabaseTickets = [];
                        try {
                            supabaseTickets = await loadTicketsFromSupabase(userIdentifier) || [];
                        } catch (syncError) {
                            console.warn('Payment is confirmed; existing-ticket lookup will retry later:', syncError);
                        }
                        const existingInSupabase = supabaseTickets.filter(t => t.transaction_id === txid);
                        if (existingInSupabase.length > 0) {
                            tickets = mergeArraysById(tickets, supabaseTickets);
                            localStorage.setItem('betix_tickets', JSON.stringify(tickets));
                            openTransactionProcessedPopup(5);
                            renderTickets();
                            renderHistory();
                            showPage('tickets');
                            processingTransactions.delete(txid);
                            resetPurchaseButton();
                            return;
                        }
                    }
                    const purchaseDate = new Date().toISOString();
                    event.standardSold = (event.standardSold || 0) + quantity;
                    event.standardLeft = (event.standardSeats || 0) - event.standardSold;
                    event.seatsLeft = Math.max(0, (Number(event.seatsLeft) || Number(event.standardSeats) || 0) - quantity);
                    event.boosts = (event.boosts || 0) + quantity;
                    
                    const existingTicketsForEvent = tickets.filter(t => t.eventId === event.id && t.ticketNumber !== undefined);
                    const lastNumber = existingTicketsForEvent.reduce((max, t) => Math.max(max, t.ticketNumber || 0), 0);
                    let nextNumber = lastNumber + 1;
                    
                    const fullName = (currentUser.first_name || currentUser.name || 'Guest') + 
                                     (currentUser.last_name ? ' ' + currentUser.last_name : '');
                    const buyerEmail = currentUser.email || 'Not provided';
                    const buyerPhone = currentUser.phone_number || 'Not provided';
                    
                    ticketsAdded = [];
                    const expirationDate = calculateTicketExpiration(event.date);
                    for (let i = 0; i < quantity; i++) {
                        const ticketId = Date.now().toString() + '-' + i + '-' + Math.random().toString(36).substring(2, 6);
                        const qrData = ticketId;
                        const organizerName = event.organizerName || event.organizer || 'Anonymous';
                        const organizerPiUid = event.organizerPiUid || event.organizer || '';
                        const ticket = {
                            id: ticketId,
                            eventId: event.id,
                            eventTitle: event.title || 'Event',
                            eventDate: event.date || new Date().toISOString(),
                            expiration_date: expirationDate,
                            eventLocation: event.location || 'Online',
                            category: event.category || '',
                            price: price,
                            ticketType: 'standard',
                            pays: event.pays || event.country || 'France',
                            buyerWallet: piUser ? piUser.username : currentUser.wallet,
                            buyerName: fullName || 'Anonymous',
                            buyerEmail: buyerEmail,
                            buyerPhone: buyerPhone,
                            userWallet: currentUser.wallet,
                            status: 'Valid',
                            purchaseDate: purchaseDate,
                            transactionId: txid || 'tx-' + Date.now(),
                            qrCode: qrData,
                            quantity: quantity,
                            durationValue: event.durationValue || null,
                            durationUnit: event.durationUnit || null,
                            organizerName: organizerName,
                            organizerPiUid: organizerPiUid,
                            eventPays: event.pays || event.country || 'France',
                            ticketNumber: nextNumber + i
                        };
                        tickets.push(ticket);
                        ticketsAdded.push(ticket);
                    }
                    saveEvents();
                    saveTickets();
                    for (let j = 0; j < ticketsAdded.length; j++) {
                        try {
                            const saved = await saveTicketToSupabase(ticketsAdded[j]);
                            if (!saved) throw new Error('Ticket save returned false');
                        } catch (ticketSyncError) {
                            if (!pendingTickets.some(p => p.id === ticketsAdded[j].id)) pendingTickets.push(ticketsAdded[j]);
                            localStorage.setItem('betix_pending_tickets', JSON.stringify(pendingTickets));
                            console.warn('Pi payment confirmed; ticket saved locally and queued for Supabase retry:', ticketSyncError);
                        }
                        await new Promise(r => setTimeout(r, 200));
                    }
                    try { await saveEventToSupabase(event); }
                    catch (eventSyncError) { console.warn('Payment confirmed; event counter sync will retry:', eventSyncError); }
                    try { renderEventsByCategory(); } catch (inventoryRenderError) { console.warn('Event inventory display refresh deferred:', inventoryRenderError); }
                    const commission = subtotal * (appSettings.commissionPercent / 100);
                    try {
                        await saveTransactionToSupabase({
                            id: 'tx-' + Date.now(),
                            buyerWallet: currentUser.wallet,
                            buyerPiUid: currentUser.piUid || currentUser.wallet,
                            eventId: event.id,
                            amount: totalPrice,
                            txid: txid || 'tx-' + Date.now(),
                            status: 'completed',
                            date: new Date().toISOString(),
                            subtotal: subtotal,
                            serviceFee: serviceFee,
                            commission: commission
                        });
                    } catch (transactionSyncError) {
                        console.warn('Payment confirmed; transaction record sync needs retry:', transactionSyncError);
                    }
                    addNotification('New sale! ' + quantity + ' ticket(s) purchased for "' + event.title + '"', 'purchase');
                    addNotification('Purchase successful! ' + quantity + ' ticket(s) for "' + event.title + '"', 'purchase');
                    renderEventsByCategory();
                    renderTickets();
                    renderHistory();
                    updateProfilePage();
                    setTimeout(() => {
                        if (typeof generateAllQRCodes === 'function') generateAllQRCodes();
                    }, 300);
                    try { await syncUserToSupabase(); } catch (userSyncError) { console.warn('Payment confirmed; profile sync deferred:', userSyncError); }
                    showSuccessPopup(event, ticketsAdded, quantity);
                    setTimeout(() => showBetixInterstitialNow('purchase'), 1200);
                    processingTransactions.delete(txid);
                    resetPurchaseButton();
                } catch (error) {
                    console.error('Payment completion / post-payment processing error:', error);
                    if (piPaymentCompleted) {
                        // Payment is already complete on Pi. Never show a false payment-failure alert.
                        if (ticketsAdded.length) {
                            try { saveTickets(); renderTickets(); renderHistory(); } catch (localRenderError) { console.warn(localRenderError); }
                            showToast('Payment successful', 'Your Pi payment is confirmed. Your ticket is available locally while synchronization finishes.', 'success');
                            showPage('tickets');
                        } else {
                            showToast('Payment confirmed', 'Pi confirmed your payment, but ticket creation needs assistance. Contact Betix support with transaction ID: ' + txid, 'warning');
                        }
                    } else {
                        showToast('Payment error', error.message || 'Pi could not confirm the payment. Please check your transaction before retrying.', 'error');
                    }
                    processingTransactions.delete(txid);
                } finally {
                    resetPurchaseButton();
                }
            },
            onCancel: function() {
                localStorage.removeItem('betix_pending_payment');
                showToast('Payment', t('paymentCancelled'), 'info');
                resetPurchaseButton();
            },
            onError: function(error) {
                localStorage.removeItem('betix_pending_payment');
                showToast(t('paymentError'), error.message || 'Unknown error', 'error');
                resetPurchaseButton();
            },
            onIncompletePaymentFound
        });
    } catch (error) {
        showToast(t('paymentError'), error.message || 'Unknown error', 'error');
        resetPurchaseButton();
    }
}

// ============================================================
// STAGGERED ANIMATION
// ============================================================
function applyStaggeredAnimation(containerSelector, delayIncrement) {
    delayIncrement = delayIncrement || 0.06;
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const items = container.children;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        item.classList.add('stagger-item');
        item.style.animationDelay = (i * delayIncrement) + 's';
    }
}

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(title, message, type) {
    type = type || 'success';
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast-notification toast-' + type;
    toast.innerHTML = '<div class="toast-icon"><i class="fas ' + (type === 'success' ? 'fa-check-circle' : 'fa-info-circle') + '"></i></div>' +
        '<div class="toast-content">' +
            '<div class="toast-title">' + escapeHtml(title) + '</div>' +
            '<div class="toast-message">' + escapeHtml(message) + '</div>' +
        '</div>' +
        '<button class="toast-close"><i class="fas fa-times"></i></button>';
    document.body.appendChild(toast);
    toast.querySelector('.toast-close').addEventListener('click', function() { closeToast(toast); });
    requestAnimationFrame(() => { toast.classList.add('show'); });
    setTimeout(() => { closeToast(toast); }, 5000);
}

function closeToast(toast) {
    if (!toast) return;
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
}

// ============================================================
// SUCCESS POPUP – sans émoji
// ============================================================
function showSuccessPopup(event, ticketsList, quantity) {
    const popup = document.getElementById('successPopup');
    const title = document.getElementById('successTitle');
    const message = document.getElementById('successMessage');
    const info = document.getElementById('successTicketInfo');
    const viewBtn = document.getElementById('viewTicketBtn');
    const homeBtn = document.getElementById('successHomeBtn');
    const closeBtn = document.getElementById('closeSuccessXBtn');
    if (!popup || popup.classList.contains('show')) return;

    const qty = quantity || (ticketsList && ticketsList.length) || 1;
    const ticket = (ticketsList && ticketsList[0]) || {};
    const totalPrice = qty * (Number(event.price) || 0);
    const eventName = event.title || t('events');
    title.textContent = t('purchaseConfirmed');
    message.textContent = t('purchaseCongratsQty').replace('{qty}', qty).replace('{event}', eventName);
    const subMsg = document.querySelector('.success-submessage');
    if (subMsg) subMsg.textContent = t('ticketAvailableShort');
    if (viewBtn) viewBtn.innerHTML = '<i class="fas fa-ticket-alt"></i> ' + t('viewMyTicket');
    if (homeBtn) homeBtn.innerHTML = '<i class="fas fa-home"></i> ' + t('backHome');

    const dateEvent = new Date(event.date);
    const dateLocales = {en:'en-US',fr:'fr-FR',es:'es-ES',pt:'pt-PT',de:'de-DE',it:'it-IT',id:'id-ID',zh:'zh-CN',ja:'ja-JP',ko:'ko-KR',ru:'ru-RU',ar:'ar',hi:'hi-IN'};
    const locale = dateLocales[currentLang] || 'en-US';
    const dateFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleDateString(locale, {day:'numeric',month:'long',year:'numeric'}) : t('dateTbd');
    const timeFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleTimeString(locale, {hour:'2-digit',minute:'2-digit'}) : t('timeTbd');
    const codeDisplay = ticket.qrCode || ticket.id || 'N/A';
    const paysDisplay = event.pays || event.country || '';
    const countryDisplay = (countryFlags[paysDisplay] || '') + ' ' + paysDisplay;
    const rows = [
      [t('eventLabel'), eventName], [t('typeLabel'), t('standard')],
      [t('dateLabel'), dateFormatted + ' · ' + timeFormatted],
      [t('locationLabel'), event.location || 'Online'], [t('countryLabel'), countryDisplay],
      [t('quantityLabel'), String(qty)], [t('totalPaidLabel'), totalPrice.toFixed(6) + ' Pi'],
      [t('referenceLabel'), codeDisplay]
    ];
    info.innerHTML = rows.map(([label,value]) => '<div class="ticket-line"><span class="ticket-label">' + escapeHtml(label) + '</span><span class="ticket-value">' + escapeHtml(String(value)) + '</span></div>').join('');

    closeBtn.onclick = function(e) { e.preventDefault(); closeSuccessPopup(); };
    homeBtn.onclick = function(e) { e.preventDefault(); closeSuccessPopup(); showPage('home'); };
    viewBtn.onclick = function(e) { e.preventDefault(); closeSuccessPopup(); showPage('tickets'); };
    popup.style.display = 'flex';
    popup.classList.add('show');
    showToast(t('purchaseSuccessful'), t('purchaseToast'), 'success');
}

function closeSuccessPopup() {
    const popup = document.getElementById('successPopup');
    if (popup) {
        popup.classList.remove('show');
        popup.style.display = 'none';
    }
    const info = document.getElementById('successTicketInfo');
    if (info) info.innerHTML = '';
    localStorage.removeItem('betix_success_popup_shown');
}

// ============================================================
// CONNEXION PI (CORRIGÉE – chargement du profil avant sync)
// ============================================================
async function connectToPi() {
    showConnectSpinner();
    const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Connection timeout (30s)')), 30000);
    });
    try {
        await Promise.race([
            (async () => {
                if (!piSDKReady) {
                    const ready = await ensurePiSDKReady();
                    if (!ready) throw new Error('Pi SDK not available after waiting.');
                }
                if (!(window.Pi || (typeof Pi !== 'undefined' && Pi))) {
                    if (confirm(t('demoMode'))) {
                        currentUser.wallet = 'demo_user';
                        currentUser.piUid = 'demo_user';
                        currentUser.name = 'Demo User';
                        currentUser.memberSince = '2026';
                        currentUser.loyaltyPoints = 0;
                        saveUser();
                        await loadProfileData();
                        await syncUserToSupabase();
                        updateActivity();
                        updateUserInfo();
                        updateProfilePage();
                        trackUserConnection();
                        renderEventsByCategory();
                        updateConnectButtons();
                        await loadAllFromSupabase();
                        await syncAllToSupabase();
                        currentFilter = 'All';
                        currentCountryFilter = 'All';
                        initFilters();
                        renderEventsByCategory();
                        showToast('Betix', t('demoConnected'), 'success');
                        closeSidebar();
                        checkAndNotifyProfileCompletion();
                        hideConnectSpinner();
                        return;
                    }
                    throw new Error('Pi Browser required.');
                }

                const scopes = ['username', 'payments'];
                const piSdk = window.Pi || Pi;
                const auth = await piSdk.authenticate(scopes, onIncompletePaymentFound);
                if (auth && auth.user) {
                    piPaymentScopeReady = true;
                    saveBetixPiAuthSession(auth);
                    closeBetixAuthGate();
                    piUser = auth.user;
                    currentUser.wallet = piUser.username;
                    currentUser.piUid = piUser.username;
                    currentUser.name = piUser.username;
                    if (!currentUser.loyaltyPoints) currentUser.loyaltyPoints = 0;

                    // NE PAS réinitialiser les champs de profil ici
                    // Charger d'abord les données existantes depuis Supabase
                    await loadProfileData();

                    // Maintenant synchroniser l'utilisateur (avec les données chargées)
                    await syncUserToSupabase();

                    updateActivity();
                    updateUserInfo();
                    updateProfilePage();
                    trackUserConnection();
                    renderEventsByCategory();
                    updateConnectButtons();
                    closeBetixAuthGate();
                    await loadAllFromSupabase();
                    await syncAllToSupabase();
                    currentFilter = 'All';
                    currentCountryFilter = 'All';
                    initFilters();
                    renderEventsByCategory();
                    showToast('Betix', t('piConnected') + piUser.username, 'success');
                    closeSidebar();

                    checkAndNotifyProfileCompletion();
                    await retryPendingTickets();
                    initRealtimeNotifications();
                    hideConnectSpinner();
                    return;
                } else {
                    throw new Error(t('authenticationFailed'));
                }
            })(),
            timeoutPromise
        ]);
    } catch (error) {
        console.error('Connection error:', error);
        let errorMsg = t('connectionError') + ': ' + (error.message || "Please try again");
        const isConnectionTimeout = /timeout/i.test(error && error.message ? error.message : '');
        if (isConnectionTimeout) {
            // Keep the diagnostic in the console without showing the intrusive timeout toast.
            errorMsg = 'Connection timeout';
            console.warn('Betix connection attempt timed out; no popup shown.');
        } else {
            showToast(t('connectionError'), errorMsg, 'error');
        }
        const authFeedback = document.getElementById('betixAuthFeedback');
        if (authFeedback && document.getElementById('betixAuthGate') && !document.getElementById('betixAuthGate').hidden) {
            authFeedback.textContent = isConnectionTimeout
                ? 'Pi did not respond. Please check Pi Browser and try again.'
                : (error.message || 'Unable to connect. Please try again.');
        }
        const btn = document.getElementById('sidebarWalletBtn');
        if (btn) {
            btn.textContent = t('connectPi');
            btn.disabled = false;
            btn.classList.remove('loading');
        }
    } finally {
        hideConnectSpinner();
    }
}

// ============================================================
// NOTIFICATION DE COMPLÉTION DE PROFIL
// ============================================================
function checkAndNotifyProfileCompletion() {
    if (currentUser.wallet && !currentUser.profile_completed && !currentUser.profile_reminder_shown) {
        setTimeout(() => {
            showToast(t('incompleteProfile'), t('pleaseCompleteProfile'), 'info');
            currentUser.profile_reminder_shown = true;
            saveUser();
        }, 5000);
    }
}

// ============================================================
// CRÉATION D'ÉVÉNEMENT
// ============================================================
async function createEvent(e) {
    e.preventDefault();
    if (!requireLogin()) return;
    if (!requireProfileComplete()) return;
    const publishBtn = document.getElementById('publishEventBtn');
    if (publishBtn.classList.contains('loading')) return;
    if (!currentUser.wallet) { alert(t('pleaseConnect')); return; }
    const title = document.getElementById('eventTitle').value.trim();
    const category = document.getElementById('eventCategory').value;
    const pays = document.getElementById('eventCountry').value;
    const date = document.getElementById('eventDate').value;
    const location = document.getElementById('eventLocation').value.trim();
    const description = document.getElementById('eventDescription').value.trim();
    const conditions = document.getElementById('eventConditions').value.trim();
    const seatsTotal = parseInt(document.getElementById('eventSeats').value) || 0;
    const durationValue = document.getElementById('eventDurationValue').value;
    const durationUnit = document.getElementById('eventDurationUnit').value;
    const durationValueNum = durationValue ? parseInt(durationValue) : null;
    if (!title) { alert(t('title') + ' ' + t('required')); return; }
    if (!date) { alert(t('dateTime') + ' ' + t('required')); return; }
    if (!location) { alert(t('location') + ' ' + t('required')); return; }
    if (seatsTotal < 1) { alert('At least one ticket must be available'); return; }
    if (!conditions) { alert(t('conditions') + ' ' + t('required')); return; }
    const images = getUploadedImages();
    if (images.length < 1) { alert('At least 1 image is required (up to 3)'); return; }
    publishBtn.classList.add('loading');
    publishBtn.disabled = true;
    try {
        const newEvent = {
            id: Date.now().toString(),
            title, category, pays, country: pays, date, location,
            description: description || '',
            conditions,
            price: 0.0003,
            seatsTotal,
            seatsLeft: seatsTotal,
            standardSeats: seatsTotal,
            standardSold: 0,
            standardLeft: seatsTotal,
            images,
            coverImage: images[0],
            organizer: currentUser.wallet,
            organizerPiUid: currentUser.piUid || currentUser.wallet,
            organizerName: currentUser.name,
            createdAt: new Date().toISOString(),
            boosts: 0,
            durationValue: durationValueNum,
            durationUnit,
            ticketTypes: { standard: { enabled: true, price: 0.0003 } }
        };
        openPublishConfirm(newEvent);
    } catch (error) { showToast(t('paymentError'), error.message || 'Unknown error', 'error'); publishBtn.classList.remove('loading'); publishBtn.disabled = false; }
}

function openPublishConfirm(eventData) {
    pendingEventData = eventData;
    document.getElementById('confirmTitle').textContent = eventData.title || 'Untitled';
    document.getElementById('confirmCategory').textContent = eventData.category || 'Uncategorized';
    document.getElementById('confirmCountry').textContent = eventData.pays || eventData.country || 'Not specified';
    document.getElementById('confirmDate').textContent = new Date(eventData.date).toLocaleDateString('en-US') + ' at ' + new Date(eventData.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('confirmLocation').textContent = eventData.location || 'Online';
    document.getElementById('confirmPrice').textContent = eventData.price + ' Pi';
    document.getElementById('confirmSeats').textContent = eventData.seatsTotal || 0;
    document.getElementById('confirmOrganizer').textContent = currentUser.name || currentUser.wallet || 'Unknown';
    document.getElementById('confirmDescription').textContent = eventData.description || 'No description';
    document.getElementById('confirmConditions').textContent = eventData.conditions || 'No conditions specified';
    const confirmTicketTypes = document.getElementById('confirmTicketTypes');
    if (confirmTicketTypes) confirmTicketTypes.textContent = 'Standard: ' + (eventData.price || 0).toFixed(6) + ' Pi';
    const confirmDuration = document.getElementById('confirmDuration');
    if (confirmDuration) {
        if (eventData.durationValue && eventData.durationUnit) {
            const unitLabels = { hours: 'Hour', days: 'Day', weeks: 'Week', months: 'Month', years: 'Year' };
            confirmDuration.textContent = eventData.durationValue + ' ' + (unitLabels[eventData.durationUnit] || eventData.durationUnit);
            confirmDuration.style.display = 'block';
        } else { confirmDuration.style.display = 'none'; }
    }
    const confirmImages = document.getElementById('confirmImages');
    if (confirmImages) {
        confirmImages.innerHTML = '';
        if (eventData.images && eventData.images.length > 0) {
            eventData.images.forEach(img => {
                const imgEl = document.createElement('img');
                imgEl.src = img; imgEl.alt = 'Event image'; imgEl.style.objectFit = 'contain'; imgEl.style.width = '70px'; imgEl.style.height = '70px'; imgEl.style.background = '#1a1a2e';
                confirmImages.appendChild(imgEl);
            });
        }
    }
    document.getElementById('publishConfirmPopup').classList.add('show');
}

function closePublishConfirmPopup() {
    document.getElementById('publishConfirmPopup').classList.remove('show');
    const publishBtn = document.getElementById('publishEventBtn');
    if (publishBtn) { publishBtn.classList.remove('loading'); publishBtn.disabled = false; }
    pendingEventData = null;
}

async function confirmPublishEvent() {
    if (!pendingEventData) { alert('Event not found'); return; }
    const publishBtn = document.getElementById('publishEventBtn');
    const confirmBtn = document.getElementById('confirmPublishBtn');
    if (confirmBtn) { confirmBtn.classList.add('loading'); confirmBtn.disabled = true; confirmBtn.textContent = t('publishing'); }
    try {
        const newEvent = pendingEventData;
        const uploadedUrls = [];
        if (newEvent.images && newEvent.images.length > 0) {
            for (let i = 0; i < newEvent.images.length; i++) {
                const url = await uploadEventImage(newEvent.id, newEvent.images[i], i);
                uploadedUrls.push(url || newEvent.images[i]);
            }
        }
        newEvent.images = uploadedUrls;
        newEvent.coverImage = uploadedUrls.length > 0 ? uploadedUrls[0] : '';
        newEvent.organizerPiUid = currentUser.piUid || currentUser.wallet;
        newEvent.isDemo = false;
        newEvent.organizerName = currentUser.name;
        const eventSaved = await saveEventToSupabase(newEvent);
        if (!eventSaved) throw new Error('The event could not be saved to the database. Please retry publication.');
        events.push(newEvent);
        saveEvents();
        await syncUserToSupabase();
        document.getElementById('eventForm').reset();
        for (let i = 0; i < 3; i++) removeImageModern(i);
        uploadedImages = {};
        addNotification(t('eventPublished') + ' "' + newEvent.title + '"', 'event');
        closePublishConfirmPopup();
        document.getElementById('publishConfirmPopup').classList.remove('show');
        renderEventsByCategory();
        updateProfilePage();
        if (publishBtn) { publishBtn.classList.remove('loading'); publishBtn.disabled = false; }
        if (confirmBtn) { confirmBtn.classList.remove('loading'); confirmBtn.disabled = false; confirmBtn.textContent = t('publishEvent'); }
        showToast('Betix', t('eventPublished'), 'success');
        clearCache('betix_cached_events');
        showPage('home');
    } catch (error) { showToast(t('paymentError'), error.message || 'Unknown error', 'error'); if (confirmBtn) { confirmBtn.classList.remove('loading'); confirmBtn.disabled = false; confirmBtn.textContent = t('publishEvent'); } if (publishBtn) { publishBtn.classList.remove('loading'); publishBtn.disabled = false; } }
}

function compressImage(file) {
    return new Promise((resolve, reject) => {
        if (!file || !file.type.startsWith('image/')) { reject(new Error('Not an image')); return; }
        const reader = new FileReader();
        reader.onload = function(ev) {
            const img = new Image();
            img.onload = function() {
                let width = img.width, height = img.height;
                const maxWidth = 1200, maxHeight = 1200;
                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width = Math.round(width * ratio); height = Math.round(height * ratio);
                }
                const canvas = document.createElement('canvas');
                canvas.width = width; canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
                ctx.drawImage(img, 0, 0, width, height);
                let format = 'image/webp';
                const testCanvas = document.createElement('canvas');
                testCanvas.width = 1; testCanvas.height = 1;
                if (!testCanvas.toDataURL('image/webp').includes('image/webp')) format = 'image/jpeg';
                resolve(canvas.toDataURL(format, 0.7));
            };
            img.onerror = function() { reject(new Error('Failed to load image')); };
            img.src = ev.target.result;
        };
        reader.onerror = function() { reject(new Error('Failed to read file')); };
        reader.readAsDataURL(file);
    });
}

async function handleImageUploadModern(file, index) {
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Please select an image'); return; }
    if (file.size > 10 * 1024 * 1024) { alert('Image is too large (max 10MB)'); return; }
    const box = document.getElementById('uploadBox' + (index + 1));
    const progress = document.getElementById('progress' + (index + 1));
    const progressFill = document.getElementById('progressFill' + (index + 1));
    const progressText = document.getElementById('progressText' + (index + 1));
    const previewContainer = document.getElementById('previewContainer' + index);
    const previewImage = document.getElementById('previewImage' + index);
    progress.style.display = 'block';
    progressFill.style.width = '0%';
    progressText.textContent = '0%';
    box.classList.add('compress');
    try {
        let interval = setInterval(() => {
            let cur = parseInt(progressFill.style.width) || 0;
            if (cur < 90) { let nw = cur + Math.random() * 15; if (nw > 90) nw = 90; progressFill.style.width = nw + '%'; progressText.textContent = Math.round(nw) + '%'; }
        }, 200);
        const compressedData = await compressImage(file);
        clearInterval(interval);
        progressFill.style.width = '100%';
        progressText.textContent = '100%';
        setTimeout(() => {
            progress.style.display = 'none';
            progressFill.style.width = '0%';
            previewImage.src = compressedData;
            previewContainer.style.display = 'block';
            box.classList.add('has-image');
            box.classList.remove('compress');
            uploadedImages[index] = compressedData;
        }, 300);
    } catch (error) { alert('Error compressing image. Please try with a smaller image.'); progress.style.display = 'none'; box.classList.remove('compress'); }
}

function removeImageModern(index) {
    const box = document.getElementById('uploadBox' + (index + 1));
    const previewContainer = document.getElementById('previewContainer' + index);
    const previewImage = document.getElementById('previewImage' + index);
    const input = document.getElementById('imageInput' + index);
    previewContainer.style.display = 'none';
    previewImage.src = '#';
    box.classList.remove('has-image');
    box.classList.remove('compress');
    input.value = '';
    delete uploadedImages[index];
}

function getUploadedImages() {
    const images = [];
    for (let key in uploadedImages) if (uploadedImages.hasOwnProperty(key)) images.push(uploadedImages[key]);
    return images;
}

function openEditEventModal(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) { alert(t('eventNotFound')); return; }
    const currentOrganizerId = String(currentUser.piUid || currentUser.wallet || '');
    const eventOrganizerIds = [event.organizerPiUid, event.organizer, event.organizerWallet].filter(Boolean).map(String);
    const isOwner = eventOrganizerIds.includes(currentOrganizerId) || (event.organizerName && event.organizerName === currentUser.name);
    if (!isOwner) { alert('You are not the organizer of this event'); return; }
    editingEventId = eventId;
    document.getElementById('editEventDescription').value = event.description || '';
    document.getElementById('editEventLocation').value = event.location || '';
    document.getElementById('editEventConditions').value = event.conditions || '';
    document.getElementById('editEventDurationValue').value = event.durationValue || '';
    document.getElementById('editEventDurationUnit').value = event.durationUnit || 'hours';
    document.getElementById('editEventSeats').value = event.seatsTotal || 0;
    document.getElementById('editEventModal').classList.add('show');
}

function closeEditEventModal() { document.getElementById('editEventModal').classList.remove('show'); editingEventId = null; }

async function saveEventEdits() {
    if (!editingEventId) return;
    const event = events.find(e => String(e.id) === String(editingEventId));
    if (!event) { alert(t('eventNotFound')); return; }

    const description = document.getElementById('editEventDescription').value.trim();
    const location = document.getElementById('editEventLocation').value.trim();
    const conditions = document.getElementById('editEventConditions').value.trim();
    const durationValueRaw = document.getElementById('editEventDurationValue').value;
    const durationUnit = document.getElementById('editEventDurationUnit').value;
    const seatsTotal = parseInt(document.getElementById('editEventSeats').value, 10) || 0;
    if (seatsTotal < 1) { alert('At least one ticket must be available'); return; }

    // Preserve sold-ticket totals while editing event details.
    const ticketsSold = Math.max(
        Number(event.standardSold || 0),
        Number(event.seatsTotal || 0) - Number(event.seatsLeft || 0),
        tickets.filter(t => String(t.eventId) === String(editingEventId)).length
    );
    if (seatsTotal < ticketsSold) {
        alert('You cannot reduce the number of seats below the ' + ticketsSold + ' already sold');
        return;
    }

    const updates = {
        description, location, conditions, seatsTotal,
        seatsLeft: seatsTotal - ticketsSold,
        durationValue: durationValueRaw ? parseInt(durationValueRaw, 10) : null,
        durationUnit: durationUnit || null,
        standardSeats: seatsTotal,
        standardLeft: seatsTotal - ticketsSold,
        standardSold: ticketsSold
    };
    const saveButton = document.querySelector('#editEventModal button[onclick*="saveEventEdits"]');
    if (saveButton) { saveButton.disabled = true; saveButton.dataset.originalText = saveButton.textContent; saveButton.textContent = t('loading'); }

    try {
        const saved = await updateEventInSupabase(editingEventId, {
            description: updates.description,
            location: updates.location,
            conditions: updates.conditions,
            max_tickets: updates.seatsTotal,
            duration_value: updates.durationValue,
            duration_unit: updates.durationUnit,
            standard_seats: updates.standardSeats
        });
        if (!saved) throw new Error('Supabase could not save the event changes. Please check your connection and database permissions.');

        Object.assign(event, updates);
        saveEvents();
        addNotification(t('editEvent') + ' "' + event.title + '"', 'event');
        closeEditEventModal();
        renderEventsByCategory();
        renderMyEvents();
        updateProfilePage();
        showToast('Betix', t('settingsSaved'), 'success');
    } catch (error) {
        console.error('Event edit failed:', error);
        alert(error.message || 'Unable to save event changes. Please try again.');
    } finally {
        if (saveButton) { saveButton.disabled = false; saveButton.textContent = saveButton.dataset.originalText || t('saveChanges'); }
    }
}

function renderMyRatings() {
    const container = document.getElementById('myRatingsList');
    if (!container) return;
    const myRatings = ratings.filter(r => r.userWallet === (currentUser.wallet || currentUser.name));
    if (!myRatings.length) { container.innerHTML = '<p style="text-align:center;padding:2rem;">' + t('noReviews') + '</p>'; return; }
    container.innerHTML = myRatings.map(r => {
        const stars = Array.from({ length: 5 }, (_, i) => i < r.rating ? '★' : '☆').join('');
        return '<div class="ticket-card"><h3>' + escapeHtml(r.eventTitle) + '</h3><div>' + t('rating') + ': ' + r.rating + '/5 ' + stars + '</div>' + (r.comment ? '<p>"' + escapeHtml(r.comment) + '"</p>' : '') + '<small>' + new Date(r.date).toLocaleDateString() + '</small></div>';
    }).join('');
    setTimeout(() => { applyStaggeredAnimation('#myRatingsList'); }, 50);
}

function setupTicketTypesUI() { /* no-op */ }

function localizedCountryName(country) {
    try { const localeMap={en:'en',fr:'fr',es:'es',pt:'pt',de:'de',it:'it',id:'id',zh:'zh-CN',ja:'ja',ko:'ko',ru:'ru',ar:'ar',hi:'hi'}; const dn=new Intl.DisplayNames([localeMap[currentLang]||'en'],{type:'region'}); const flag=countryFlags[country]||''; const pts=Array.from(flag).map(ch=>ch.codePointAt(0)).filter(n=>n>=127462&&n<=127487); const code=pts.length===2?String.fromCharCode(...pts.map(n=>n-127397)):null; return code ? dn.of(code) : country; } catch (_) { return country; }
}

function initCountrySelectors() {
    const filterSelect = document.getElementById('countrySelect');
    if (filterSelect) {
        filterSelect.innerHTML = '';
        countriesList.forEach(country => {
            const flag = countryFlags[country] || '';
            const option = document.createElement('option');
            option.value = country;
            option.textContent = flag + ' ' + (country === 'All' ? t('allCountries') : localizedCountryName(country));
            if (country === currentCountryFilter) option.selected = true;
            filterSelect.appendChild(option);
        });
    }
    const eventSelect = document.getElementById('eventCountry');
    if (eventSelect) {
        eventSelect.innerHTML = '';
        countriesList.forEach(country => {
            if (country === 'All') return;
            const flag = countryFlags[country] || '';
            const option = document.createElement('option');
            option.value = country;
            option.textContent = flag + ' ' + (country === 'All' ? t('allCountries') : localizedCountryName(country));
            if (country === 'France') option.selected = true;
            eventSelect.appendChild(option);
        });
    }
    setTimeout(() => {
        const filterSelect = document.getElementById('countrySelect');
        if (filterSelect) {
            const options = filterSelect.querySelectorAll('option');
            options.forEach((opt, i) => {
                opt.classList.add('stagger-item');
                opt.style.animationDelay = (i * 0.015) + 's';
            });
        }
        const eventSelect = document.getElementById('eventCountry');
        if (eventSelect) {
            const options = eventSelect.querySelectorAll('option');
            options.forEach((opt, i) => {
                opt.classList.add('stagger-item');
                opt.style.animationDelay = (i * 0.015) + 's';
            });
        }
    }, 50);
}

// ============================================================
// LANGUE, TRADUCTIONS ET UI
// ============================================================
function changeLanguage(lang) {
    const supportedLanguages = ['en','fr','es','pt','zh','id','de','it','ja','ko','ru','ar','hi'];
    currentLang = supportedLanguages.includes(lang) ? lang : 'en';
    localStorage.setItem('betix_language', currentLang);
    const settingsSelect = document.getElementById('settingsLangSelect');
    if (settingsSelect) settingsSelect.value = currentLang;
    const nativeSelect = document.getElementById('nativeLangSelect');
    if (nativeSelect) nativeSelect.value = currentLang;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    updateUITranslations();
    initFilters();
    renderEventsByCategory();
    if (typeof updateProfilePage === 'function') updateProfilePage();
}

function updateUITranslations() {
    const piSignInLabel = document.getElementById('sidebarPiSignInLabel');
    if (piSignInLabel) {
        const labels = {en:'Sign in with Pi',fr:'Se connecter avec Pi',es:'Iniciar sesión con Pi',pt:'Entrar com Pi',de:'Mit Pi anmelden',it:'Accedi con Pi',id:'Masuk dengan Pi',zh:'使用 Pi 登录',ja:'Piでログイン',ko:'Pi로 로그인',ru:'Войти через Pi',ar:'تسجيل الدخول باستخدام Pi',hi:'Pi से साइन इन करें'};
        piSignInLabel.textContent = labels[currentLang] || labels.en;
    }
    const piStatus = document.getElementById('piSignInStatus');
    if (piStatus && window.piSignInIdentity) {
        const statusLabels = {en:'Pi identity verified: ',fr:'Identité Pi vérifiée : ',es:'Identidad Pi verificada: ',pt:'Identidade Pi verificada: ',de:'Pi-Identität bestätigt: ',it:'Identità Pi verificata: ',id:'Identitas Pi terverifikasi: ',zh:'Pi 身份已验证：',ja:'Pi IDを確認済み：',ko:'Pi 신원 확인됨: ',ru:'Личность Pi подтверждена: ',ar:'تم التحقق من هوية Pi: ',hi:'Pi पहचान सत्यापित: '};
        piStatus.textContent = (statusLabels[currentLang] || statusLabels.en) + '@' + (window.piSignInIdentity.username || '');
    }

    const profileName = document.getElementById('profileNameDisplay');
    if (profileName) profileName.textContent = currentUser.name || t('guest');
    const profileWallet = document.getElementById('profileWalletDisplay');
    if (profileWallet) profileWallet.textContent = currentUser.wallet || currentUser.piUid || t('notConnected');
    const profileMemberLabel = document.querySelector('.profile-member-line [data-betix-i18n="memberSince"]');
    if (profileMemberLabel) profileMemberLabel.textContent = t('memberSince');
    const bioLabel = document.getElementById('betixOwnBioLabel');
    if (bioLabel) bioLabel.textContent = t('bio');
    const bioSave = document.getElementById('betixSaveBioBtn');
    if (bioSave) bioSave.textContent = t('saveBio');
    const bioInput = document.getElementById('betixOwnBio');
    if (bioInput) bioInput.placeholder = t('bioPlaceholder');
    const profileStats = [
      ['.stat-card:nth-child(1) .stat-label','myEventsCount'],
      ['.stat-card:nth-child(2) .stat-label','myTicketsCount'],
      ['.stat-card:nth-child(3) .stat-label','history'],
      ['.stat-card:nth-child(4) .stat-label','rated']
    ];
    profileStats.forEach(([selector,key]) => { const el = document.querySelector('#profilePage ' + selector); if (el) { const icon = el.querySelector('i'); el.textContent = ''; if (icon) el.appendChild(icon); el.append(' ' + t(key)); } });
    const profilePostsTitle = document.querySelector('.betix-own-posts-heading h3');
    if (profilePostsTitle) profilePostsTitle.innerHTML = '<i class="fas fa-calendar-star"></i> ' + t('myPublications');
    const profilePostsSub = document.querySelector('.betix-own-posts-heading p');
    if (profilePostsSub) profilePostsSub.textContent = t('publishedEvents');
    const sidebarItems = document.querySelectorAll('.sidebar-item[data-page]');
    const pageMap = { home: t('home'), myevents: t('myEvents'), profile: t('profile'), settings: t('settings'), tickets: t('myTickets'), history: t('ticketHistory'), faq: t('faq'), admin: t('administration'), scan: scanEnglish('scanTicket') };
    sidebarItems.forEach(item => {
        const page = item.dataset.page;
        if (pageMap[page]) {
            const icon = item.querySelector('i');
            item.innerHTML = '';
            if (icon) item.appendChild(icon);
            item.appendChild(document.createTextNode(' ' + pageMap[page]));
        }
    });
    document.getElementById('sidebarName') && (document.getElementById('sidebarName').textContent = currentUser.name || t('guest'));
    document.getElementById('sidebarWallet') && (document.getElementById('sidebarWallet').textContent = currentUser.wallet ? t('connected') : t('notConnected'));
    document.getElementById('sidebarWalletBtn') && (document.getElementById('sidebarWalletBtn').textContent = currentUser.wallet ? t('disconnect') : t('connectPi'));
    document.querySelectorAll('.sidebar-item').forEach(item => { const label=(item.textContent||'').trim(); if (/whitepaper/i.test(label)) item.innerHTML='<i class="fas fa-file-alt"></i> '+t('whitepaper'); else if (/^faq$/i.test(label)) item.innerHTML='<i class="fas fa-question-circle"></i> '+t('faq'); });
    document.querySelectorAll('a[href="faq.html"]').forEach(a=>a.textContent=t('faq'));
    document.querySelectorAll('a[href="whitepaper.html"]').forEach(a=>a.textContent=t('whitepaper'));
    const socialTitle = document.querySelector('.sidebar-social-title');
    if (socialTitle) socialTitle.textContent = t('followUs');
    const heroTitle = document.querySelector('.hero-text h1');
    if (heroTitle) heroTitle.textContent = t('heroTitle');
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = t('searchEvent');
    const countryLabel = document.querySelector('.filter-country-select label');
    if (countryLabel) countryLabel.innerHTML = '<i class="fas fa-globe-africa"></i> ' + t('chooseCountry');
    const eventsTitle = document.querySelector('.events-title');
    if (eventsTitle) eventsTitle.textContent = t('upcomingEvents');
    const eventsSub = document.querySelector('.events-sub');
    if (eventsSub) eventsSub.textContent = t('joinCommunity');
    document.querySelector('#navHome span') && (document.querySelector('#navHome span').textContent = t('home'));
    const publishLabel = document.querySelector('#navCreate .nav-create-label');
    if (publishLabel) publishLabel.textContent = t('publishShort');
    const successTicketButton = document.querySelector('.pc-btn-primary');
    if (successTicketButton) successTicketButton.innerHTML = '<i class="fas fa-ticket-alt"></i> ' + t('viewMyTicket');
    document.querySelector('#navMenu span') && (document.querySelector('#navMenu span').textContent = t('menu'));
    const backLabel = document.querySelector('.back-btn .back-btn-label');
    if (backLabel) backLabel.textContent = t('back');
    const setText = (selector, key) => {
        document.querySelectorAll(selector).forEach(el => { el.textContent = t(key); });
    };
    // Generic translation hook for static and dynamically rendered UI labels.
    document.querySelectorAll('[data-betix-i18n]').forEach(el => {
        const key = el.getAttribute('data-betix-i18n');
        if (!key) return;
        const icon = el.querySelector(':scope > i');
        if (icon) {
            el.replaceChildren(icon, document.createTextNode(' ' + t(key)));
        } else {
            el.textContent = t(key);
        }
    });
    setText('[data-betix-i18n="buyTicket"]', 'buyTicket');
    setText('[data-betix-i18n="follow"]', 'follow');
    setText('[data-betix-i18n="followers"]', 'followers');
    setText('[data-betix-i18n="following"]', 'following');
    setText('[data-betix-i18n="myPublications"]', 'myPublications');
    setText('[data-betix-i18n="publishedEvents"]', 'publishedEvents');
    setText('[data-betix-i18n="dashboard"]', 'dashboard');
    setText('[data-betix-i18n="activeUsers"]', 'activeUsers');
    setText('[data-betix-i18n="revenue"]', 'revenue');
    setText('[data-betix-i18n="save"]', 'save');
    setText('[data-betix-i18n="cancel"]', 'cancel');
    document.querySelectorAll('[data-betix-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.getAttribute('data-betix-i18n-placeholder'));
    });
    // Translate event categories while preserving their stored values.
    const categorySelect = document.getElementById('eventCategory');
    if (categorySelect) Array.from(categorySelect.options).forEach(option => { if (!option.dataset.originalCategory) option.dataset.originalCategory = option.value || option.textContent; option.textContent = translateCategory(option.dataset.originalCategory); });
    const categoryLabel = document.querySelector('#eventForm .form-group select#eventCategory')?.closest('.form-group')?.querySelector('label');
    if (categoryLabel) categoryLabel.textContent = t('eventCategory');
    const publishHeading = document.querySelector('#publishPage .events-title, #publishPage h2, #createEventPage h2');
    if (publishHeading) publishHeading.textContent = t('publishEvent');
    const quantityHeading = document.querySelector('.quantity-popup-header h3');
    if (quantityHeading) quantityHeading.textContent = t('chooseQuantity');
    const confirmHeading = document.querySelector('.confirm-purchase-header h3');
    if (confirmHeading) confirmHeading.textContent = t('confirmPurchase');
    const qtyPopup = document.querySelector('.quantity-popup');
    if (qtyPopup) {
        const rows = qtyPopup.querySelectorAll('.quantity-receipt .receipt-row span:first-child');
        if (rows[0]) rows[0].textContent = t('subtotal');
        if (rows[1]) rows[1].textContent = t('serviceFee');
        if (rows[2]) rows[2].textContent = t('total');
        const cancelBtn = qtyPopup.querySelector('.quantity-popup-footer .btn-secondary-modal'); if (cancelBtn) cancelBtn.textContent = t('cancel');
        const confirmBtn = document.getElementById('confirmBuyBtn'); if (confirmBtn) confirmBtn.innerHTML = '<i class="fas fa-lock"></i> ' + t('confirmPurchase');
    }
    const confirmPopup = document.querySelector('.confirm-purchase-popup');
    if (confirmPopup) {
        const rows = confirmPopup.querySelectorAll('.confirm-purchase-receipt .receipt-row span:first-child');
        if (rows[0]) rows[0].textContent = t('subtotal');
        if (rows[1]) rows[1].textContent = t('serviceFee');
        if (rows[2]) rows[2].textContent = t('total');
        const buttons = confirmPopup.querySelectorAll('.confirm-purchase-footer button');
        if (buttons[0]) buttons[0].textContent = t('cancel');
        if (buttons[1]) buttons[1].textContent = t('confirmPurchase');
    }
    const chatBtn = document.getElementById('chatFloatBtn');
    if (chatBtn) { chatBtn.setAttribute('aria-label', t('chatSupport')); chatBtn.setAttribute('title', t('chatSupport')); }
    const chatInput = document.getElementById('chatInput'); if (chatInput) chatInput.placeholder = t('chatPlaceholder');
    const chatSend = document.getElementById('chatSendBtn'); if (chatSend) chatSend.textContent = t('chatSend');
    const chatLogo = document.querySelector('.chat-logo'); if (chatLogo) chatLogo.textContent = t('chatSupport');
    const chatStatus = document.querySelector('.chat-status'); if (chatStatus) chatStatus.textContent = t('chatOnline');
    const footerTitles = document.querySelectorAll('.footer-col h4');
    if (footerTitles.length >= 3) {
        footerTitles[0].textContent = t('footerTitleInfo');
        footerTitles[1].textContent = t('footerTitleBetix');
        footerTitles[2].textContent = t('footerTitlePartners');
    }
    const footerLinks = document.querySelectorAll('.footer-col ul li a');
    const footerLinkTexts = [
        t('footerTermsSale'), t('footerTermsUse'), t('footerPrivacy'), t('footerAccessibility'),
        t('footerPrivacyChoices'), t('footerFanGuide'), t('footerLegal'), t('footerCookies'),
        t('footerAbout'), t('footerContact'), t('footerFeedback'), t('footerHelp'),
        t('footerJoinCommunity'), t('footerPiNetwork'), t('footerSecure')
    ];
    footerLinks.forEach((link, index) => { if (index < footerLinkTexts.length) link.textContent = footerLinkTexts[index]; });
    const footerSlogan = document.querySelector('.footer-slogan');
    if (footerSlogan) footerSlogan.textContent = t('footerSlogan');
    const footerDesc = document.querySelector('.footer-desc');
    if (footerDesc) footerDesc.textContent = t('footerDesc');
    const footerRights = document.querySelectorAll('.footer-bottom span');
    if (footerRights.length >= 1) footerRights[0].textContent = '© 2026 Betix. ' + t('footerRights');
    if (footerRights.length >= 2) footerRights[footerRights.length - 1].textContent = t('footerBuiltOn');
    applyScanTranslations();
}

function detectLanguage() {
    const supportedLanguages = ['en','fr','es','pt','zh','id','de','it','ja','ko','ru','ar','hi'];
    let savedLang = localStorage.getItem('betix_language') || 'en';
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang && supportedLanguages.includes(urlLang)) {
        localStorage.setItem('betix_language', urlLang);
        savedLang = urlLang;
    }
    currentLang = supportedLanguages.includes(savedLang) ? savedLang : 'en';
    const nativeSelect = document.getElementById('nativeLangSelect');
    if (nativeSelect) { nativeSelect.value = currentLang; nativeSelect.style.display = 'none'; }
    const settingsSelect = document.getElementById('settingsLangSelect');
    if (settingsSelect) settingsSelect.value = currentLang;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    setTimeout(() => updateUITranslations(), 100);
    return currentLang;
}

function syncSettingsLanguageSelector() {
    const settingsSelect = document.getElementById('settingsLangSelect');
    if (settingsSelect) {
        settingsSelect.value = currentLang;
        settingsSelect.addEventListener('change', function() { changeLanguage(this.value); });
    }
}

// ============================================================
// NOTIFICATIONS
// ============================================================
async function deleteNotification(id) {
    notifications = notifications.filter(n => n.id !== id);
    saveNotifications();
    await deleteNotificationFromSupabase(id);
    renderNotificationsPage();
    updateNotifBadgeHeader();
    updateSidebarNotifBadge();
}

function clearAllNotifications() {
    if (notifications.length === 0) return;
    if (confirm('Delete all notifications?')) {
        notifications = [];
        saveNotifications();
        renderNotificationsPage();
        updateNotifBadgeHeader();
        updateSidebarNotifBadge();
        addNotification('All notifications have been cleared.', 'info');
    }
}

function renderNotificationsPage() {
    const container = document.getElementById('notificationsList');
    if (!container) return;
    if (!notifications || notifications.length === 0) {
        container.innerHTML = '<div class="notification-empty">' +
            '<i class="fas fa-bell-slash"></i>' +
            '<p style="font-size:0.95rem;">' + t('noNotifications') + '</p>' +
        '</div>';
        return;
    }
    let html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:8px;">' +
        '<span style="font-size:0.85rem;color:#6b7280;">' + notifications.length + ' notification(s)</span>' +
        '<button class="btn-secondary" onclick="clearAllNotifications()" style="background:#ef4444;color:white;border:none;padding:4px 14px;border-radius:20px;cursor:pointer;font-size:0.75rem;">' +
            '<i class="fas fa-trash"></i> Clear all' +
        '</button>' +
    '</div>';
    notifications.forEach((notif) => {
        const time = new Date(notif.date);
        const timeStr = time.toLocaleDateString('en-US') + ' ' + time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const unreadClass = notif.read ? '' : 'unread';
        const type = notif.type || 'info';
        const iconMap = { purchase: 'fa-shopping-cart', event: 'fa-calendar-plus', info: 'fa-info-circle', warning: 'fa-exclamation-triangle', success: 'fa-check-circle' };
        const icon = iconMap[type] || 'fa-info-circle';
        html += '<div class="notification-item type-' + type + ' ' + unreadClass + '">' +
            '<div class="notif-icon"><i class="fas ' + icon + '"></i></div>' +
            '<div class="notif-content">' +
                '<div class="notif-msg">' + escapeHtml(notif.message) + '</div>' +
                '<div class="notif-time">' + timeStr + '</div>' +
            '</div>' +
            '<button class="notif-delete-btn" onclick="deleteNotification(\'' + notif.id + '\')" title="Delete"><i class="fas fa-times"></i></button>' +
        '</div>';
    });
    container.innerHTML = html;
    const unreadIds = notifications.filter(n => !n.read).map(n => n.id);
    notifications.forEach(n => n.read = true);
    saveNotifications();
    markNotificationsAsReadInSupabase(unreadIds);
    updateNotifBadgeHeader();
    updateSidebarNotifBadge();
}

function updateNotifBadgeHeader() {
    const badge = document.getElementById('notifBadgeHeader');
    if (!badge) return;
    const unread = notifications.filter(n => !n.read).length;
    if (unread > 0) { badge.textContent = unread; badge.style.display = 'flex'; } else { badge.style.display = 'none'; }
    updateSidebarNotifBadge();
}

function updateSidebarNotifBadge() {
    const badge = document.getElementById('sidebarNotifBadge');
    if (!badge) return;
    const unread = notifications.filter(n => !n.read).length;
    if (unread > 0) { badge.textContent = unread; badge.classList.remove('hidden'); } else { badge.classList.add('hidden'); }
}

function addNotification(message, type) {
    const notif = { id: Date.now().toString(), message, type: type || 'info', read: false, date: new Date().toISOString() };
    notifications.unshift(notif);
    if (notifications.length > 100) notifications = notifications.slice(0, 100);
    saveNotifications();
    saveNotificationToSupabase(notif).then(saved => {
        if (!saved) return;
        const local = notifications.find(n => n.id === notif.id);
        if (local) {
            local.id = String(saved.id);
            local.date = saved.created_at || local.date;
            saveNotifications();
        }
    });
    updateNotifBadgeHeader();
}

// ============================================================
// NAVIGATION ET PROFIL
// ============================================================
function goToMyEvents() { showPage('myevents'); }
function goToTickets() { showPage('tickets'); }
function goToHistory() { showPage('history'); }
function goToRatings() { showPage('ratings'); }

function calculateLoyaltyPoints() {
    let points = 0;
    for (let i = 0; i < ratings.length; i++) if (ratings[i].userWallet === (currentUser.wallet || currentUser.name)) points += ratings[i].rating;
    currentUser.loyaltyPoints = points;
    saveUser();
    return points;
}

function updateActivity() { lastActivity = Date.now(); localStorage.setItem('betix_last_activity', lastActivity); }
function isSessionExpired() { return (Date.now() - parseInt(localStorage.getItem('betix_last_activity') || 0)) > 2592000000; }

// ============================================================
// DISCONNECT (avec sauvegarde du profil avant déconnexion)
// ============================================================
async function disconnectPi() {
    if (!confirm(t('disconnect') + '?')) return;
    await showBetixInterstitialNow('logout');
    if (realtimeChannel) { supabaseClient.removeChannel(realtimeChannel); realtimeChannel = null; }
    
    try {
        await syncUserToSupabase();
        console.log('Profile saved to Supabase before disconnection.');
    } catch (error) {
        console.error('Error saving profile before disconnection:', error);
    }

    const profileBackup = {
        first_name: currentUser.first_name || '',
        last_name: currentUser.last_name || '',
        country: currentUser.country || '',
        address: currentUser.address || '',
        email: currentUser.email || '',
        phone_number: currentUser.phone_number || '',
        profile_completed: currentUser.profile_completed || false,
        profile_reminder_shown: currentUser.profile_reminder_shown || false
    };
    localStorage.setItem('betix_profile_backup', JSON.stringify(profileBackup));

    currentUser = {
        name: 'Guest',
        wallet: null,
        piUid: null,
        memberSince: '2026',
        loyaltyPoints: 0,
        first_name: '',
        last_name: '',
        country: '',
        address: '',
        email: '',
        phone_number: '',
        profile_completed: false,
        profile_reminder_shown: false
    };
    piUser = null;
    saveUser();
    localStorage.removeItem('betix_last_activity');
    localStorage.removeItem('betix_pending_payment');
    updateUserInfo();
    updateProfilePage();
    renderEventsByCategory();
    renderTickets();
    renderHistory();
    updateConnectButtons();
    closeSidebar();
    showToast('Betix', t('disconnected'), 'success');
}

function logout() { disconnectPi(); }
function startSessionMonitor() { setInterval(() => { if (currentUser.wallet && isSessionExpired()) { disconnectPi(); showToast('Session', t('sessionExpired'), 'error'); } }, 300000); }
function bindActivityListeners() { ['click','scroll','keydown','touchstart'].forEach(e => document.addEventListener(e, updateActivity)); }

// ============================================================
// ORGANIZER FOLLOW + REPEAT BOOKING METRICS
// ============================================================
function getOrganizerBookingCount(organizerId) {
    if (!organizerId) return 0;
    const buyerId = currentUser.piUid || currentUser.wallet;
    if (!buyerId) return 0;
    const relevant = tickets.filter(ticket =>
        String(ticket.buyerWallet || ticket.userWallet || '') === String(buyerId) &&
        String(ticket.organizerPiUid || '') === String(organizerId)
    );
    // Multiple tickets in one checkout count as one booking; a later checkout counts again.
    return new Set(relevant.map(ticket => ticket.transactionId || ticket.purchaseDate || ticket.id)).size;
}

async function loadOrganizerFollowState(organizerId) {
    const btn = document.getElementById('followOrganizerBtn');
    const countEl = document.getElementById('organizerFollowerCount');
    if (!organizerId || !supabaseClient) { if (btn) btn.disabled = true; return; }
    if (!currentUser.piUid && !currentUser.wallet) {
        if (btn) { btn.disabled = false; btn.textContent = t('followOrganizer'); }
        return;
    }
    try {
        const followerId = currentUser.piUid || currentUser.wallet;
        const { data, error } = await supabaseClient.from('organizer_follows').select('id').eq('follower_pi_uid', followerId).eq('organizer_pi_uid', organizerId).maybeSingle();
        if (error) throw error;
        if (btn) { btn.disabled = false; btn.classList.toggle('is-following', Boolean(data)); btn.textContent = data ? t('followingOrganizer') : t('followOrganizer'); }
        const { count, error: countError } = await supabaseClient.from('organizer_follows').select('id', { count: 'exact', head: true }).eq('organizer_pi_uid', organizerId);
        if (!countError && countEl) countEl.textContent = (count || 0) + ' follower(s)';
    } catch (error) {
        console.warn('Organizer follow state unavailable. Apply the Betix SQL migration.', error);
        if (btn) { btn.disabled = false; btn.textContent = t('followOrganizer'); }
        if (countEl) countEl.textContent = '';
    }
}

async function toggleOrganizerFollow(organizerId) {
    if (!currentUser.piUid && !currentUser.wallet) { showToast('Betix', t('followLogin'), 'warning'); return; }
    if (!organizerId || String(organizerId) === String(currentUser.piUid || currentUser.wallet)) { showToast('Betix', 'You cannot follow your own organizer account.', 'info'); return; }
    const btn = document.getElementById('followOrganizerBtn');
    if (btn) { btn.disabled = true; }
    const followerId = currentUser.piUid || currentUser.wallet;
    try {
        const { data: existing, error: readError } = await supabaseClient.from('organizer_follows').select('id').eq('follower_pi_uid', followerId).eq('organizer_pi_uid', organizerId).maybeSingle();
        if (readError) throw readError;
        if (existing) {
            const { error } = await supabaseClient.from('organizer_follows').delete().eq('id', existing.id);
            if (error) throw error;
            showToast('Betix', t('followRemoved'), 'success');
        } else {
            const { error } = await supabaseClient.from('organizer_follows').insert({ follower_pi_uid: followerId, organizer_pi_uid: organizerId });
            if (error) throw error;
            showToast('Betix', t('followSaved'), 'success');
            setTimeout(() => showBetixInterstitialNow('follow'), 700);
        }
        await loadOrganizerFollowState(organizerId);
    } catch (error) {
        console.error('Organizer follow update failed:', error);
        showToast('Follow organizer', 'Could not save your follow. Apply the SQL migration and check Supabase permissions.', 'error');
        if (btn) btn.disabled = false;
    }
}

async function loadFollowingEvents() {
    const container = document.getElementById('followingEventsList');
    if (!container) return;
    const followerId = currentUser.piUid || currentUser.wallet;
    if (!followerId) { container.innerHTML = '<p style="text-align:center;padding:24px;color:#64748b;">' + t('followLogin') + '</p>'; return; }
    container.innerHTML = '<p style="text-align:center;padding:24px;color:#64748b;">Loading…</p>';
    try {
        const { data, error } = await supabaseClient.from('organizer_follows').select('organizer_pi_uid').eq('follower_pi_uid', followerId);
        if (error) throw error;
        const ids = [...new Set((data || []).map(row => String(row.organizer_pi_uid || '')).filter(Boolean))];
        const now = Date.now();
        const upcoming = events.filter(event => ids.includes(String(event.organizerPiUid || event.organizer || '')) && new Date(event.date).getTime() >= now && event.status !== 'cancelled');
        upcoming.sort((a,b) => new Date(a.date) - new Date(b.date));
        if (!upcoming.length) { container.innerHTML = '<p style="text-align:center;padding:24px;color:#64748b;">' + t('noFollowedEvents') + '</p>'; return; }
        container.innerHTML = '<div class="events-grid-centered">' + upcoming.map(renderEventCard).join('') + '</div>';
        setTimeout(() => { applyStaggeredAnimation('#followingEventsList .event-card-classic'); initCarouselIndicators(); }, 60);
    } catch (error) {
        console.error('Could not load followed organizer events:', error);
        container.innerHTML = '<p style="text-align:center;padding:24px;color:#b91c1c;">Could not load followed organizers. Apply the Betix SQL migration and check Supabase permissions.</p>';
    }
}



function closeProfileActionMenu() {
    const menu = document.getElementById('betixProfileActionMenu');
    if (menu) menu.remove();
}

function openProfileActionMenu(anchor, memberId) {
    const id = String(memberId || '').trim();
    if (!id) return;
    closeProfileActionMenu();
    const menu = document.createElement('div');
    menu.id = 'betixProfileActionMenu';
    menu.className = 'betix-profile-action-menu';
    menu.setAttribute('role', 'menu');
    menu.innerHTML = `<button type="button" role="menuitem" onclick="reportPublicProfile(decodeURIComponent('${encodeURIComponent(id)}'))"><i class="fas fa-flag"></i><span>${escapeHtml(t('reportProfile'))}</span></button><button type="button" role="menuitem" onclick="closeProfileActionMenu();openPublicProfile(decodeURIComponent('${encodeURIComponent(id)}'))"><i class="fas fa-user"></i><span>${escapeHtml(t('viewProfile'))}</span></button>`;
    document.body.appendChild(menu);
    const rect = anchor.getBoundingClientRect();
    const width = Math.min(230, window.innerWidth - 24);
    menu.style.width = width + 'px';
    menu.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)) + 'px';
    menu.style.top = Math.min(window.innerHeight - menu.offsetHeight - 12, rect.bottom + 8) + 'px';
    const dismiss = (event) => {
        if (!menu.contains(event.target) && event.target !== anchor) {
            closeProfileActionMenu();
            document.removeEventListener('click', dismiss, true);
            document.removeEventListener('keydown', onKey);
        }
    };
    const onKey = (event) => { if (event.key === 'Escape') { closeProfileActionMenu(); document.removeEventListener('click', dismiss, true); document.removeEventListener('keydown', onKey); } };
    setTimeout(() => document.addEventListener('click', dismiss, true), 0);
    document.addEventListener('keydown', onKey);
}

async function reportPublicProfile(memberId) {
    closeProfileActionMenu();
    const reporter = currentUser.piUid || currentUser.wallet;
    if (!reporter) { showToast('Betix', t('followLogin'), 'warning'); return; }
    const reason = window.prompt(t('reportProfilePrompt') + '\n1. ' + t('reportReasonSpam') + '\n2. ' + t('reportReasonAbuse') + '\n3. ' + t('reportReasonOther'), '1');
    if (reason === null) return;
    const reasons = { '1': 'spam', '2': 'abuse', '3': 'other' };
    const selectedReason = reasons[String(reason).trim()] || 'other';
    try {
        const { error } = await supabaseClient.from('profile_reports').insert({
            reporter_pi_uid: String(reporter),
            reported_pi_uid: String(memberId),
            reason: selectedReason
        });
        if (error) throw error;
        showToast('Betix', t('reportProfileSubmitted'), 'success');
    } catch (error) {
        console.error('Profile report failed:', error);
        showToast('Betix', t('reportProfileFailed'), 'error');
    }
}

async function openPublicProfile(memberId) {
    const requestedId = String(memberId || '').trim();
    if (!requestedId) {
        showToast('Betix', t('profileNotFound'), 'warning');
        return;
    }
    closePublicProfile();
    const modal = document.createElement('div');
    modal.id = 'betixPublicProfileModal';
    modal.className = 'betix-public-profile-backdrop';
    modal.innerHTML = `<section class="betix-public-profile"><button class="betix-public-profile-close" onclick="closePublicProfile()" aria-label="${escapeHtml(t('close'))}">×</button><div class="betix-public-profile-cover"></div><div class="betix-public-profile-body"><p>${escapeHtml(t('loading'))}</p></div></section>`;
    modal.addEventListener('click', e => { if (e.target === modal) closePublicProfile(); });
    document.body.appendChild(modal);

    try {
        // Home event cards can carry either a Pi UID or a username. Resolve both
        // forms to the canonical Pi UID before loading profile/follow data.
        let u = null;
        let profileError = null;
        const profileFields = 'pi_uid,username,first_name,last_name,country,created_at';
        const byPiUid = await supabaseClient.from('public_profiles').select(profileFields).eq('pi_uid', requestedId).maybeSingle();
        if (byPiUid.error) profileError = byPiUid.error;
        else u = byPiUid.data;
        if (!u) {
            const byUsername = await supabaseClient.from('public_profiles').select(profileFields).eq('username', requestedId).maybeSingle();
            if (!byUsername.error && byUsername.data) u = byUsername.data;
            else if (byUsername.error) profileError = byUsername.error;
        }
        // Some installations expose the profile in `users` before the public
        // profile view is populated. Use it as a safe fallback.
        if (!u) {
            const byUser = await supabaseClient.from('users')
                .select('pi_uid,username,first_name,last_name,country,created_at,bio')
                .eq('pi_uid', requestedId).maybeSingle();
            if (!byUser.error && byUser.data) u = byUser.data;
            else if (byUser.error) profileError = byUser.error;
        }
        if (!u || !u.pi_uid) throw new Error(t('profileNotFound'));
        const id = String(u.pi_uid);

        // Profile display must remain available even if optional follow-count
        // queries fail (for example, before the follow-table migration).
        let followers = [], following = [], profileBio = u.bio || '';
        const [followersResult, followingResult, bioResult] = await Promise.all([
            supabaseClient.from('organizer_follows').select('follower_pi_uid').eq('organizer_pi_uid', id),
            supabaseClient.from('organizer_follows').select('organizer_pi_uid').eq('follower_pi_uid', id),
            supabaseClient.from('users').select('bio').eq('pi_uid', id).maybeSingle()
        ]);
        if (!followersResult.error) followers = followersResult.data || [];
        if (!followingResult.error) following = followingResult.data || [];
        if (!bioResult.error && bioResult.data && bioResult.data.bio) profileBio = bioResult.data.bio;

        // Use the already-loaded event collection first; this keeps profile
        // navigation working consistently from the home feed and event detail.
        let posts = (Array.isArray(events) ? events : []).filter(ev =>
            String(ev.organizerPiUid || ev.organizer || '') === id
        );
        if (!posts.length) {
            const postsResult = await supabaseClient.from('events')
                .select('id,title,event_date,location,image_url,organizer_pi_uid')
                .eq('organizer_pi_uid', id).order('event_date', {ascending:true});
            if (!postsResult.error) posts = postsResult.data || [];
        }

        const viewer = currentUser.piUid || currentUser.wallet;
        let followed = false;
        if (viewer && String(viewer) !== id) {
            const followResult = await supabaseClient.from('organizer_follows').select('id')
                .eq('follower_pi_uid', viewer).eq('organizer_pi_uid', id).maybeSingle();
            if (!followResult.error) followed = !!followResult.data;
        }
        const name = [u.first_name, u.last_name].filter(Boolean).join(' ').trim() || u.username || id;
        const joinedText = u.created_at ? new Date(u.created_at).toLocaleDateString(currentLang || 'en', {year:'numeric',month:'long',day:'numeric'}) : '';
        const cards = posts.map(ev => {
            const eventId = encodeURIComponent(String(ev.id));
            const eventDate = ev.event_date || ev.date;
            const image = ev.image_url || ev.coverImage || (Array.isArray(ev.images) ? ev.images[0] : '');
            return `<article class="betix-public-post">` +
                (image ? `<img src="${escapeHtml(image)}" alt="" loading="lazy">` : `<span class="betix-public-post-placeholder"><i class="fas fa-calendar"></i></span>`) +
                `<span class="betix-public-post-info"><strong>${escapeHtml(ev.title || 'Event')}</strong><small>${escapeHtml(eventDate && !isNaN(new Date(eventDate).getTime()) ? new Date(eventDate).toLocaleDateString() : 'Date TBD')} · ${escapeHtml(ev.location || '')}</small></span>` +
                `<button type="button" class="betix-public-post-view" onclick="goHomeToProfilePublication(decodeURIComponent('${eventId}'))"><i class="fas fa-eye"></i> ${escapeHtml(t('viewPublication'))}</button></article>`;
        }).join('');
        const safeId = encodeURIComponent(id);
        modal.querySelector('.betix-public-profile-body').innerHTML =
            `<div class="betix-public-profile-top"><div class="betix-public-profile-avatar"><span>${escapeHtml(name.split(/\s+/).filter(Boolean).slice(0,2).map(part => part.charAt(0).toUpperCase()).join('') || 'B')}</span></div><div class="betix-public-identity"><h2>${escapeHtml(name)}</h2><p class="betix-public-handle">@${escapeHtml(u.username || id)}</p></div>` +
            (viewer && String(viewer) !== id ? `<button class="betix-public-follow-btn" onclick="togglePublicMemberFollow(decodeURIComponent('${safeId}'),this)">${followed ? escapeHtml(t('following')) : escapeHtml(t('follow'))}</button>` : (viewer && String(viewer) === id ? `<button class="betix-public-follow-btn betix-public-edit-btn" onclick="closePublicProfile();showPage('profile')"><i class="fas fa-pen"></i> ${escapeHtml(t('editProfile'))}</button>` : '')) +
            `</div><p class="betix-public-location">${escapeHtml(u.country || t('betixMember'))}</p>` +
            `<section class="betix-public-bio"><h3>${escapeHtml(t('bio'))}</h3><p>${escapeHtml(profileBio || t('bioPlaceholder'))}</p>${joinedText ? `<small>${escapeHtml(t('joinedBetix'))}: ${escapeHtml(joinedText)}</small>` : ''}</section>` +
            `<div class="betix-public-stats"><button onclick="showPublicFollowList(decodeURIComponent('${safeId}'),'followers')"><strong>${followers.length}</strong><span>${escapeHtml(t('followers'))}</span></button>` +
            `<button onclick="showPublicFollowList(decodeURIComponent('${safeId}'),'following')"><strong>${following.length}</strong><span>${escapeHtml(t('following'))}</span></button>` +
            `<div><strong>${posts.length}</strong><span>${escapeHtml(t('events'))}</span></div></div>` +
            `<h3>${escapeHtml(t('publishedEvents'))}</h3><div class="betix-public-posts">${cards || ('<p>' + escapeHtml(t('noPublishedEvents')) + '</p>')}</div>`;
    } catch (e) {
        console.error('Public profile error:', e, profileError || '');
        const body = modal.querySelector('.betix-public-profile-body');
        if (body) body.innerHTML = `<p class="betix-public-empty">${escapeHtml(e.message || t('profileLoadError'))}</p>`;
    }
}

function goHomeToProfilePublication(eventId) {
    closePublicProfile();
    showPage('home');
    const id = String(eventId);
    setTimeout(() => {
        const card = document.querySelector('.event-card-classic[data-id="' + CSS.escape(id) + '"]');
        if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.add('betix-profile-event-highlight');
            setTimeout(() => card.classList.remove('betix-profile-event-highlight'), 2400);
        } else {
            openEventDetails(id);
        }
    }, 220);
}

async function saveBetixOwnBio() {
    const field = document.getElementById('betixOwnBio');
    const button = document.getElementById('betixSaveBioBtn');
    const piUid = currentUser.piUid || currentUser.wallet;
    if (!field || !piUid) { showToast('Betix', t('pleaseConnect'), 'warning'); return; }
    const bio = field.value.trim().slice(0, 280);
    if (button) { button.disabled = true; button.textContent = t('loading'); }
    try {
        const {error} = await supabaseClient.from('users').update({bio, updated_at:new Date().toISOString()}).eq('pi_uid', piUid);
        if (error) throw error;
        currentUser.bio = bio; saveUser();
        showToast('Betix', t('settingsSaved'), 'success');
    } catch (e) {
        console.error('Bio save failed:', e);
        showToast('Betix', t('errorSavingSettings'), 'error');
    } finally {
        if (button) { button.disabled = false; button.textContent = t('saveBio'); }
    }
}
window.saveBetixOwnBio = saveBetixOwnBio;

function closePublicProfile() {
    const modal = document.getElementById('betixPublicProfileModal');
    if (modal) modal.remove();
}
async function togglePublicMemberFollow(memberId, button) {
    const follower = currentUser.piUid || currentUser.wallet;
    if (!follower) { showToast('Betix', t('followLogin'), 'warning'); return; }
    if (String(follower) === String(memberId)) return;
    button.disabled = true;
    try {
        const {data:old,error:readError} = await supabaseClient.from('organizer_follows').select('id')
            .eq('follower_pi_uid',follower).eq('organizer_pi_uid',memberId).maybeSingle();
        if (readError) throw readError;
        if (old) {
            const {error} = await supabaseClient.from('organizer_follows').delete().eq('id',old.id);
            if (error) throw error;
        } else {
            const {error} = await supabaseClient.from('organizer_follows').insert({follower_pi_uid:follower,organizer_pi_uid:memberId});
            if (error) throw error;
            setTimeout(() => showBetixInterstitialNow('follow'), 700);
        }
        await openPublicProfile(memberId);
    } catch (e) {
        console.error('Member follow failed:',e);
        showToast('Betix','Could not update follow. Check Supabase permissions.','error');
        button.disabled = false;
    }
}
async function showPublicFollowList(memberId,kind) {
    const isFollowers = kind === 'followers';
    const col = isFollowers ? 'follower_pi_uid' : 'organizer_pi_uid';
    const filter = isFollowers ? 'organizer_pi_uid' : 'follower_pi_uid';
    try {
        const {data:links,error} = await supabaseClient.from('organizer_follows').select(col).eq(filter,memberId);
        if (error) throw error;
        const ids = [...new Set((links || []).map(x => x[col]).filter(Boolean))];
        if (!ids.length) { showToast('Betix','No '+kind+' yet.','info'); return; }
        const {data:users,error:userError} = await supabaseClient.from('public_profiles')
            .select('pi_uid,username,first_name,last_name').in('pi_uid',ids);
        if (userError) throw userError;
        const body = document.querySelector('#betixPublicProfileModal .betix-public-profile-body');
        if (body) {
            const rows = (users || []).map(u => {
                const uid = encodeURIComponent(String(u.pi_uid));
                const n = [u.first_name,u.last_name].filter(Boolean).join(' ').trim() || u.username || u.pi_uid;
                return `<button onclick="openPublicProfile(decodeURIComponent('${uid}'))"><i class="fas fa-user-circle"></i> ${escapeHtml(n)} <small>@${escapeHtml(u.username || u.pi_uid)}</small></button>`;
            }).join('');
            body.insertAdjacentHTML('beforeend',`<div class="betix-public-list"><h3>${isFollowers?'Followers':'Following'}</h3>${rows || '<p>Member profiles unavailable.</p>'}</div>`);
        }
    } catch (e) {
        console.error('Follow list error:',e);
        showToast('Betix','Could not load follow list.','error');
    }
}
async function loadOwnFollowCounts() {
    const id = currentUser.piUid || currentUser.wallet;
    if (!id) return;
    try {
        const [{count:a},{count:b}] = await Promise.all([
            supabaseClient.from('organizer_follows').select('id',{count:'exact',head:true}).eq('organizer_pi_uid',id),
            supabaseClient.from('organizer_follows').select('id',{count:'exact',head:true}).eq('follower_pi_uid',id)
        ]);
        const fa = document.getElementById('ownFollowerCount'), fb = document.getElementById('ownFollowingCount');
        if (fa) fa.textContent = a || 0;
        if (fb) fb.textContent = b || 0;
    } catch (e) { console.warn('Follow counts unavailable:',e); }
}
async function showOwnFollowList(kind) {
    const id = currentUser.piUid || currentUser.wallet;
    if (id) await showPublicFollowList(id,kind);
}

// ============================================================
// TICKET QR SCANNER — atomic status update prevents double entry
// ============================================================
let betixQrScanner = null;
let ticketScanBusy = false;
function setTicketScanStatus(message, type) {
    const el = document.getElementById('ticketScanStatus');
    if (!el) return;
    el.textContent = message;
    el.className = 'betix-scan-status' + (type ? ' ' + type : '');
}
function showTicketScanResult(title, detail, type) {
    const el = document.getElementById('ticketScanResult');
    if (!el) return;
    el.hidden = false;
    const state = type || '';
    el.className = 'betix-scan-result ' + state + (state === 'success' ? ' betix-scan-approved' : (state === 'error' && /already|déjà|used|utilisé|utilizada|使用済み|مستخدمة/i.test(String(title)) ? ' betix-scan-duplicate' : ''));
    const icon = state === 'success' ? '<div class="betix-scan-verdict-icon" aria-hidden="true"><i class="fas fa-check"></i></div>' : (el.classList.contains('betix-scan-duplicate') ? '<div class="betix-scan-verdict-icon duplicate" aria-hidden="true"><i class="fas fa-ban"></i></div>' : '');
    el.innerHTML = icon + '<div class="betix-scan-result-copy"><h3>' + escapeHtml(title) + '</h3><p>' + escapeHtml(detail || '') + '</p></div>';
}
async function startTicketScanner() {
    if (!currentUser.piUid && !currentUser.wallet) { showToast('Betix', t('pleaseConnect'), 'warning'); return; }
    if (typeof Html5Qrcode === 'undefined') { setTicketScanStatus(scanEnglish('scanCameraError'), 'error'); return; }
    try {
        if (!betixQrScanner) betixQrScanner = new Html5Qrcode('ticketQrReader');
        const startBtn = document.getElementById('startTicketScannerBtn');
        const stopBtn = document.getElementById('stopTicketScannerBtn');
        if (startBtn) startBtn.disabled = true;
        setTicketScanStatus(scanEnglish('scanStarting'));
        await betixQrScanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: { width: 240, height: 240 }, aspectRatio: 1 }, async decodedText => {
            if (ticketScanBusy) return;
            await stopTicketScanner();
            await validateScannedTicket(decodedText);
        }, () => {});
        if (stopBtn) stopBtn.disabled = false;
        setTicketScanStatus(scanEnglish('scanReady'));
    } catch (error) {
        console.error('QR scanner start failed:', error);
        setTicketScanStatus(scanEnglish('scanCameraError'), 'error');
        const startBtn = document.getElementById('startTicketScannerBtn');
        if (startBtn) startBtn.disabled = false;
    }
}
async function stopTicketScanner() {
    const stopBtn = document.getElementById('stopTicketScannerBtn');
    const startBtn = document.getElementById('startTicketScannerBtn');
    try { if (betixQrScanner && betixQrScanner.isScanning) await betixQrScanner.stop(); } catch (error) { console.warn('Scanner stop:', error); }
    if (stopBtn) stopBtn.disabled = true;
    if (startBtn) startBtn.disabled = false;
}
let betixOrganizerScanRows = [];
let betixOrganizerScanEventId = 'all';

function exportOrganizerScannedParticipants() {
    const rows = eventId && eventId !== 'all' ? betixOrganizerScanRows.filter(row => String(row.event_id) === String(eventId)) : betixOrganizerScanRows;
    if (!rows.length) { showToast('Export', 'No scan operations to export.', 'info'); return; }
    const csvRows = [['Date', 'Event', 'Participant', 'Ticket ID', 'Ticket type', 'Status', 'Message', 'Checked in by']];
    rows.forEach(row => csvRows.push([row.used_at || '', row.event_title || '', row.buyer_name || '', row.code || row.id || '', row.ticket_type || '', row.status || '', row.message || '', row.scanned_by_name || '']));
    const csv = '\uFEFF' + csvRows.map(row => row.map(value => '"' + String(value ?? '').replace(/"/g, '""') + '"').join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'betix-scan-operations-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
}

function filterOrganizerScanHistory(eventId) {
    betixOrganizerScanEventId = eventId || 'all';
    const container = document.getElementById('organizerScanHistoryList');
    if (!container) return;
    const rows = betixOrganizerScanRows;
    if (!rows.length) {
        container.innerHTML = '<p class="betix-checkin-empty">' + escapeHtml(scanEnglish('scanHistoryEmpty')) + '</p>';
        return;
    }
    const labels = { valid: scanEnglish('scanStatusValid'), used: scanEnglish('scanStatusUsed'), invalid: scanEnglish('scanStatusInvalid'), expired: scanEnglish('scanStatusInvalid'), refunded: scanEnglish('scanStatusInvalid') };
    container.innerHTML = '<div class="betix-checkin-history-list">' + rows.map((row, i) => {
        const checked = row.used_at ? new Date(row.used_at).toLocaleString(currentLang || 'en', { dateStyle: 'medium', timeStyle: 'medium' }) : '—';
        const status = String(row.status || 'invalid').toLowerCase();
        const valid = status === 'valid';
        const icon = valid ? 'fa-check' : status === 'used' ? 'fa-ban' : 'fa-times';
        const details = [
            ['Participant', row.buyer_name || 'N/A'], ['Event', row.event_title || 'N/A'],
            ['Ticket code', row.code || row.id || 'N/A'], ['Ticket type', row.ticket_type || 'N/A'],
            ['Status', labels[status] || status.toUpperCase()], ['Scanned at', checked],
            ['Scanned by', row.scanned_by_name || 'N/A'], ['Message', row.message || '—']
        ];
        const detailHtml = details.map(pair => '<div class="betix-scan-detail-line"><span>' + escapeHtml(pair[0]) + '</span><strong>' + escapeHtml(String(pair[1])) + '</strong></div>').join('');
        return '<article class="betix-checkin-row betix-checkin-row-' + escapeHtml(status) + '"><span class="betix-checkin-row-icon"><i class="fas ' + icon + '"></i></span><div class="betix-checkin-row-main"><strong>' + escapeHtml(row.buyer_name || 'Unknown ticket') + '</strong><span>' + escapeHtml(row.event_title || 'Unknown event') + '</span><small>' + escapeHtml(checked) + (row.message ? ' · ' + escapeHtml(row.message) : '') + '</small><details class="betix-scan-row-details"><summary>View details</summary>' + detailHtml + '<div class="betix-scan-detail-actions"><button type="button" onclick="copyOrganizerScanEntry(' + i + ')"><i class="fas fa-copy"></i> Copy</button><button type="button" onclick="printOrganizerScanEntry(' + i + ')"><i class="fas fa-file-pdf"></i> Save PDF</button></div></details></div><span class="betix-checkin-used">' + escapeHtml(labels[status] || status.toUpperCase()) + '</span></article>';
    }).join('') + '</div>';
}

async function renderOrganizerScanHistory() {
    const container = document.getElementById('organizerScanHistoryList');
    if (!container) return;
    container.innerHTML = '<p class="betix-checkin-empty">' + escapeHtml(scanEnglish('scanHistoryLoading')) + '</p>';
    try {
        const auth = getBetixPiAuthSession();
        if (!auth?.accessToken) {
            container.innerHTML = '<p class="betix-checkin-empty">Sign in with Pi to view your saved scan history.</p>';
            return;
        }
        const base = String(window.BETIX_CONFIG?.backendURL || 'https://api.betix-app.com').replace(/\/+$/, '');
        const response = await fetch(base + '/api/scan-history', {
            method: 'GET', cache: 'no-store',
            headers: { 'Authorization': 'Bearer ' + auth.accessToken, 'Accept': 'application/json', 'Cache-Control': 'no-cache' }
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok || !payload.success) throw new Error(payload.message || 'Could not load saved scan history.');
        betixOrganizerScanRows = (payload.entries || []).map(row => ({
            id: row.id, code: row.ticket_code || row.ticket_id || '',
            event_id: row.event_id || '', event_title: row.event_title || 'N/A',
            buyer_name: row.buyer_name || 'N/A', ticket_type: row.ticket_type || 'standard',
            used_at: row.scanned_at, status: row.status || 'invalid',
            message: row.message || '', scanned_by_name: row.scanned_by_name || ''
        }));
        const headingWrap = document.querySelector('.betix-scan-history-heading');
        if (headingWrap && !document.getElementById('betixOrganizerScanControls')) {
            const controls = document.createElement('div');
            controls.id = 'betixOrganizerScanControls';
            controls.className = 'betix-organizer-scan-controls';
            controls.innerHTML = '<button type="button" id="betixExportScannedParticipants"><i class="fas fa-file-csv"></i> Download CSV</button><button type="button" id="betixPrintScannedParticipants"><i class="fas fa-print"></i> Print</button>';
            headingWrap.insertAdjacentElement('afterend', controls);
            controls.querySelector('#betixExportScannedParticipants').addEventListener('click', exportOrganizerScannedParticipants);
            controls.querySelector('#betixPrintScannedParticipants').addEventListener('click', printOrganizerScanHistory);
        }
        const selector = document.getElementById('betixScanEventFilter');
        if (selector) {
            const current = betixOrganizerScanEventId;
            const uniqueEvents = [...new Map(betixOrganizerScanRows.filter(row => row.event_id).map(row => [String(row.event_id), row])).values()];
            selector.innerHTML = '<option value="all">All operations</option>' + uniqueEvents.map(row =>
                '<option value="' + escapeHtml(String(row.event_id)) + '">' + escapeHtml(row.event_title || 'Event') + '</option>'
            ).join('');
            selector.value = [...selector.options].some(option => option.value === current) ? current : 'all';
            betixOrganizerScanEventId = selector.value;
        }
        filterOrganizerScanHistory(betixOrganizerScanEventId);
    } catch (error) {
        console.error('Organizer check-in history error:', error);
        container.innerHTML = '<p class="betix-checkin-empty error">' + escapeHtml(error.message || scanEnglish('scanInvalid')) + '</p>';
    }
}
function copyOrganizerScanEntry(index) {
    const row = betixOrganizerScanRows[index];
    if (!row) return;
    const text = [
        'Participant: ' + (row.buyer_name || 'N/A'), 'Event: ' + (row.event_title || 'N/A'),
        'Ticket code: ' + (row.code || row.id || 'N/A'), 'Ticket type: ' + (row.ticket_type || 'N/A'),
        'Status: ' + (row.status || 'N/A'), 'Scanned at: ' + (row.used_at ? new Date(row.used_at).toLocaleString() : 'N/A'),
        'Scanned by: ' + (row.scanned_by_name || 'N/A'), 'Message: ' + (row.message || '—')
    ].join('\n');
    const fallback = () => { const area=document.createElement('textarea'); area.value=text; document.body.appendChild(area); area.select(); try { document.execCommand('copy'); showToast('Copied','Scan details copied.','success'); } catch (_) { showToast('Copy','Unable to copy scan details.','error'); } area.remove(); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => showToast('Copied','Scan details copied.','success')).catch(fallback); else fallback();
}
function printOrganizerScanEntry(index) {
    const row = betixOrganizerScanRows[index];
    if (!row) return;
    const date = row.used_at ? new Date(row.used_at).toLocaleString() : 'N/A';
    const fields = [['Participant',row.buyer_name],['Event',row.event_title],['Ticket code',row.code || row.id],['Ticket type',row.ticket_type],['Status',row.status],['Scanned at',date],['Scanned by',row.scanned_by_name],['Message',row.message]];
    const popup = window.open('', '_blank', 'width=720,height=800');
    if (!popup) { showToast('PDF','Allow pop-ups to save this scan as PDF.','warning'); return; }
    popup.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Betix scan record</title><style>body{font:16px Arial,sans-serif;color:#08143f;padding:32px}h1{font-size:24px}p{padding:12px 0;border-bottom:1px solid #ddd}b{display:inline-block;width:150px}</style></head><body><h1>Betix — Scan record</h1>' + fields.map(([k,v])=>'<p><b>'+escapeHtml(k)+'</b>'+escapeHtml(String(v||'N/A'))+'</p>').join('') + '<script>window.onload=()=>window.print()<\/script></body></html>');
    popup.document.close();
}

function printOrganizerScanHistory() {
    if (!betixOrganizerScanRows.length) {
        showToast('Print', 'No scan operations to print.', 'info');
        return;
    }
    document.body.classList.add('betix-print-organizer-history');
    const cleanup = () => document.body.classList.remove('betix-print-organizer-history');
    window.addEventListener('afterprint', cleanup, { once: true });
    setTimeout(() => { window.print(); setTimeout(cleanup, 1200); }, 150);
}

async function validateScannedTicket(rawCode) {
    const code = String(rawCode || '').trim();
    if (!code || ticketScanBusy) return;
    ticketScanBusy = true;
    setTicketScanStatus(scanEnglish('scanVerifying'));
    try {
        const auth = getBetixPiAuthSession();
        if (!auth?.accessToken) throw new Error(scanEnglish('scanSignInRequired'));
        const response = await fetch('https://api.betix-app.com/api/tickets/validate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + auth.accessToken },
            body: JSON.stringify({ qrCode: code })
        });
        const result = await response.json().catch(() => ({}));
        if (response.status === 409 || result.code === 'TICKET_ALREADY_USED') {
            setTicketScanStatus('Ticket already used', 'error');
            showTicketScanResult(scanEnglish('scanDuplicateTitle'), scanEnglish('scanAdmissionDenied'), 'error');
            await renderOrganizerScanHistory();
            return;
        }
        if (!response.ok || !result.success) {
            const message = result.message || 'Ticket verification failed.';
            setTicketScanStatus(message, 'error');
            showTicketScanResult('Verification failed', message, 'error');
            return;
        }
        const usedTicket = result.ticket || {};
        const now = usedTicket.used_at || new Date().toISOString();
        const operatorId = String(result.organizerPiUid || auth.user?.uid || '');
        const localTicket = tickets.find(item => String(item.id) === String(usedTicket.id));
        if (localTicket) {
            localTicket.status = 'Used'; localTicket.usedAt = now; localTicket.usedBy = operatorId;
            if (!usedTickets.some(id => String(id) === String(usedTicket.id))) usedTickets.push(usedTicket.id);
            localStorage.setItem('betix_tickets', JSON.stringify(tickets));
            saveUsedTickets();
        }
        // Force a fresh read for the signed-in buyer; never upsert stale local data.
        const buyerId = usedTicket.buyer_pi_uid;
        if (buyerId) clearCache('betix_cached_tickets_' + buyerId);
        const signedInId = currentUser.piUid || currentUser.wallet;
        if (signedInId && buyerId && String(buyerId) === String(signedInId)) {
            tickets = await loadTicketsFromSupabase(signedInId, true);
            localStorage.setItem('betix_tickets', JSON.stringify(tickets));
        }
        renderTickets(); renderHistory(); updateProfilePage();
        await renderOrganizerScanHistory();
        setTicketScanStatus('Ticket successfully verified', 'success');
        showTicketScanResult(scanEnglish('scanSuccessTitle'), (usedTicket.event_title || scanEnglish('scanEvent')) + ' · ' + (usedTicket.buyer_name || 'Attendee') + ' · ' + new Date(now).toLocaleString('en-US'), 'success');
    } catch (error) {
        console.error('Ticket validation failed:', error);
        const message = error.message || 'Could not verify ticket.';
        setTicketScanStatus(message, 'error');
        showTicketScanResult('Verification error', message, 'error');
    } finally { ticketScanBusy = false; }
}
async function logTicketScan(ticket, result) {
    try {
        await supabaseClient.from('ticket_scan_logs').insert({ ticket_id: String(ticket.id), event_id: String(ticket.event_id || ''), organizer_pi_uid: ticket.organizer_pi_uid || '', scanned_by: currentUser.piUid || currentUser.wallet || '', scan_result: result });
    } catch (error) { console.warn('Ticket scan log could not be saved:', error); }
}

// ============================================================
// SHOW PAGE
// ============================================================
function showPage(pageName) {
    if (pageName !== 'scan') stopTicketScanner();
    updateActivity();
    const pages = ['homePage','createPage','ticketsPage','historyPage','profilePage','settingsPage','ratingsPage','adminPage','slidesPage','myeventsPage','notificationsPage','scanPage','followingPage'];
    pages.forEach(id => { const el = document.getElementById(id); if (el) { el.style.display = 'none'; el.classList.add('hidden-page'); } });
    let displayPage = pageName;
    if (pageName === 'home') {
        const homeTarget = document.getElementById('homePage');
        if (homeTarget) {
            homeTarget.style.display = 'block';
            homeTarget.classList.remove('hidden-page');
        }
        renderEventsByCategory();
        displayPage = 'home';
    } else {
        const target = document.getElementById(pageName + 'Page');
        if (target) {
            target.style.display = 'block';
            target.classList.remove('hidden-page');
        }
        displayPage = pageName;
    }

    // Apply a light, page-specific entrance animation after the target is visible.
    // Animation classes are presentation-only and do not alter page data or handlers.
    const transitionTarget = document.getElementById((pageName === 'home' ? 'homePage' : pageName + 'Page'));
    if (transitionTarget) {
        const transitionClasses = [
            'betix-enter-fade', 'betix-enter-up', 'betix-enter-left',
            'betix-enter-zoom', 'betix-enter-right'
        ];
        pages.forEach(id => {
            const pageEl = document.getElementById(id);
            if (pageEl) pageEl.classList.remove(...transitionClasses);
        });
        const transitionByPage = {
            home: 'betix-enter-fade',
            create: 'betix-enter-up',
            myevents: 'betix-enter-left',
            profile: 'betix-enter-zoom',
            tickets: 'betix-enter-up',
            history: 'betix-enter-up',
            scan: 'betix-enter-fade',
            notifications: 'betix-enter-right',
            settings: 'betix-enter-up',
            admin: 'betix-enter-up'
        };
        const animationClass = transitionByPage[pageName];
        if (animationClass) {
            // Restart the animation when the same page is selected again.
            void transitionTarget.offsetWidth;
            transitionTarget.classList.add(animationClass);
        }
    }

    if (pageHistory[pageHistory.length - 1] !== displayPage) pageHistory.push(displayPage);
    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
        if (displayPage === 'home') { backBtn.classList.add('hidden'); backBtn.style.display = 'none'; }
        else { backBtn.classList.remove('hidden'); backBtn.style.display = 'flex'; }
    }
    if (pageName === 'following') loadFollowingEvents();
    if (pageName === 'scan') {
        applyScanTranslations();
        // The scanner is embedded directly in index.html (not an iframe or a separate route).
        // Do not call stopTicketScanner here: that belongs to the older scanner implementation
        // and was hiding/stopping the scanner when the Scan Ticket menu was opened.
        const scanPage = document.getElementById('scanPage');
        if (scanPage) {
            scanPage.classList.remove('hidden-page');
            scanPage.style.display = 'block';
            scanPage.style.visibility = 'visible';
            scanPage.style.opacity = '1';
            scanPage.setAttribute('aria-hidden', 'false');
        }
        if (typeof window.initBetixEmbeddedScanner === 'function') {
            window.initBetixEmbeddedScanner();
        }
        // Load the organizer's check-in history whenever the scanner page opens.
        if (typeof renderOrganizerScanHistory === 'function') {
            renderOrganizerScanHistory();
        }
    }
    if (pageName === 'tickets' || pageName === 'history') {
        if (pageName === 'tickets' && !document.querySelector('#ticketsList .ticket-list-item, #ticketsList p')) showTicketSkeletons(2);
        if (pageName === 'history' && !document.querySelector('#historyList .ticket-list-item, #historyList p')) showHistorySkeletons(2);
        renderTickets(); renderHistory();
        const buyerId = currentUser.piUid || currentUser.wallet;
        if (buyerId) {
            clearCache('betix_cached_tickets_' + buyerId);
            loadTicketsFromSupabase(buyerId, true).then(data => {
                // Supabase is the source of truth: Used tickets must never remain in My Tickets.
                tickets = (data || []).map(ticket => ({...ticket, status: ticket.status || 'Valid'}));
                localStorage.setItem('betix_tickets', JSON.stringify(tickets));
                renderTickets(); renderHistory(); updateProfilePage();
            }).catch(error => console.warn('Ticket list refresh failed:', error));
        }
    }
    if (pageName === 'profile') { 
        updateProfilePage();
        loadOwnFollowCounts(); 
        if (currentUser.piUid || currentUser.wallet) {
            loadProfileData(); 
        } else {
            populateProfileForm();
            const complete = checkProfileComplete().complete;
            enableEditMode(!complete);
            if (currentUser.email) {
                document.getElementById('emailVerificationStatus').innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Verified</span>';
            }
            if (currentUser.phone_number) {
                document.getElementById('phoneVerificationStatus').innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Verified</span>';
            }
        }
    }
    if (pageName === 'ratings') renderMyRatings();
    if (pageName === 'admin') loadAdminPage();
    if (pageName === 'myevents') { if (!document.querySelector('#myEventsList .my-event-card-modern, #myEventsList .my-events-section')) showMyEventsSkeletons(3); renderMyEvents(); }
    if (pageName === 'notifications') { if (!document.querySelector('#notificationsList .notification-item, #notificationsList .notification-empty')) showNotificationSkeletons(4); renderNotificationsPage(); }
    if (pageName === 'home' || pageName === 'myevents') {
        setTimeout(initCarouselIndicators, 300);
    }
    closeSidebar();
    window.scrollTo(0, 0);
}

function goBack() {
    const detailModal = document.getElementById('eventDetailModal');
    if (detailModal && detailModal.classList.contains('show')) { closeEventDetailModalAndGoBack(); return; }
    if (pageHistory.length > 1) { pageHistory.pop(); showPage(pageHistory[pageHistory.length - 1] || 'home'); } else showPage('home');
}

function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('overlay').classList.remove('active'); document.body.style.overflow = ''; }
function openSidebar() { document.getElementById('sidebar').classList.add('open'); document.getElementById('overlay').classList.add('active'); document.body.style.overflow = 'hidden'; }

// ============================================================
// UPDATE CONNECT BUTTONS
// ============================================================
function updateConnectButtons() {
    const sidebarBtn = document.getElementById('sidebarWalletBtn');
    if (sidebarBtn) {
        if (currentUser.wallet) {
            sidebarBtn.textContent = t('disconnect');
            sidebarBtn.classList.add('disconnect');
            sidebarBtn.classList.remove('loading');
            sidebarBtn.onclick = function() { disconnectPi(); };
            sidebarBtn.disabled = false;
        } else {
            sidebarBtn.textContent = t('connectPi');
            sidebarBtn.classList.remove('disconnect');
            sidebarBtn.classList.remove('loading');
            sidebarBtn.onclick = function() { connectToPi(); };
            sidebarBtn.disabled = false;
        }
    }
    const profilePageBtn = document.getElementById('profileConnectBtnPage');
    if (profilePageBtn) {
        if (currentUser.wallet) {
            profilePageBtn.textContent = t('disconnect');
            profilePageBtn.className = 'btn-primary disconnect-btn';
            profilePageBtn.onclick = function() { disconnectPi(); };
        } else {
            profilePageBtn.textContent = t('connectPi');
            profilePageBtn.className = 'btn-primary';
            profilePageBtn.onclick = function() { connectToPi(); };
        }
    }
}

function showConnectSpinner() {
    const btn = document.getElementById('sidebarWalletBtn');
    if (btn) { btn.textContent = t('connecting'); btn.disabled = true; btn.classList.add('loading'); }
}
function hideConnectSpinner() {
    const btn = document.getElementById('sidebarWalletBtn');
    if (btn) { btn.disabled = false; btn.classList.remove('loading'); updateConnectButtons(); }
}

function trackUserConnection() {
    if (!currentUser.wallet) return;
    let existing = connectedUsers.find(u => u.wallet === currentUser.wallet);
    const userData = { name: currentUser.name, wallet: currentUser.wallet, ticketCount: tickets.length, lastSeen: new Date().toLocaleString(), loyaltyPoints: currentUser.loyaltyPoints || 0, memberSince: currentUser.memberSince || '2026' };
    if (!existing) connectedUsers.push(userData);
    else { Object.assign(existing, userData); }
    localStorage.setItem('betix_connected_users', JSON.stringify(connectedUsers));
    syncUserToSupabase();
}

// ============================================================
// RENDER MY EVENTS
// ============================================================
function renderMyEvents() {
    const container = document.getElementById('myEventsList'); if (!container) return;
    const userId = currentUser.piUid || currentUser.wallet;
    const myEvents = events.filter(e => e.organizer === userId || e.organizerPiUid === userId || e.organizerName === currentUser.name);
    if (myEvents.length === 0) { container.innerHTML = '<div style="text-align:center;padding:3rem;color:var(--gray);background:#f9fafb;border-radius:16px;border:1px solid #e5e7eb;"><i class="fas fa-calendar-plus" style="font-size:2.5rem;color:var(--primary);margin-bottom:12px;display:block;"></i><p style="font-size:1rem;font-weight:500;margin-bottom:4px;">' + t('noEvents') + '</p><p style="font-size:0.85rem;">' + t('createEvent') + '</p></div>'; return; }
    const ongoingEvents = myEvents.filter(e => !isEventPast(e) && e.status !== 'cancelled').sort((a,b) => new Date(a.date)-new Date(b.date));
    const pastEvents = myEvents.filter(e => isEventPast(e) || e.status === 'cancelled').sort((a,b) => new Date(b.date)-new Date(a.date));
    let html = '<div class="my-events-section"><div class="my-events-section-header"><h3><i class="fas fa-calendar-check" style="color:#10b981;"></i> Événements en cours</h3><span class="my-events-count">' + ongoingEvents.length + '</span></div>';
    html += ongoingEvents.length ? '<div class="my-events-grid">' + ongoingEvents.map(e => renderMyEventCardModern(e)).join('') + '</div>' : '<p class="my-events-empty">Aucun événement en cours ou à venir.</p>';
    html += '</div><div class="my-events-section my-events-section-past"><div class="my-events-section-header"><h3><i class="fas fa-calendar-times" style="color:#6b7280;"></i> Événements passés</h3><span class="my-events-count">' + pastEvents.length + '</span></div>';
    html += pastEvents.length ? '<div class="my-events-grid my-events-grid-past">' + pastEvents.map(e => renderMyEventCardModern(e)).join('') + '</div>' : '<p class="my-events-empty">Aucun événement passé.</p>';
    html += '</div>'; container.innerHTML = html;
    updateScanButtonVisibility(); setTimeout(() => applyStaggeredAnimation('#myEventsList .my-events-grid'), 50); setTimeout(initCarouselIndicators, 300);
}

function renderMyEventCardModern(event) {
    const dateEvent = new Date(event.date);
    const dateFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) : 'Date to be defined';
    const timeFormatted = !isNaN(dateEvent.getTime()) ? dateEvent.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}) : 'Time to be defined';
    const fallbackImage = eventImagesList[event.category] || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop';
    const imageUrl = event.coverImage || (event.images && event.images[0]) || fallbackImage;
    const ticketSold = tickets.filter(t => t.eventId === event.id).length;
    const past = isEventPast(event), cancelled = event.status === 'cancelled', live = isEventLive(event);
    let statusBadge='', statusClass='';
    if (cancelled) { statusBadge='ANNULÉ'; statusClass='ended'; }
    else if (past) { statusBadge='<i class="fas fa-history"></i> PASSÉ'; statusClass='ended'; }
    else if (live) { statusBadge='🔴 EN COURS'; statusClass='live'; }
    else if (event.seatsLeft <= 0) { statusBadge=t('soldOut'); statusClass='sold-out'; }
    else { statusBadge=t('new'); }
    const countryFlag = countryFlags[event.pays || event.country] || '', countryDisplay = event.pays || event.country || 'International';
    let durationDisplay=''; if (event.durationValue && event.durationUnit) { const u={hours:'Hour',days:'Day',weeks:'Week',months:'Month',years:'Year'}; durationDisplay=event.durationValue+' '+(u[event.durationUnit]||event.durationUnit); }
    const typesDisplay = event.ticketTypes?.standard?.enabled ? 'Standard: '+(event.ticketTypes.standard.price||0).toFixed(6)+' Pi' : 'No ticket types';
    const cardClass='my-event-card-modern'+(past||cancelled?' my-event-card-past':'');
    return '<div class="'+cardClass+'"><div class="event-image-wrapper"><img src="'+imageUrl+'" class="event-image" alt="'+escapeHtml(event.title)+'" onerror="this.src=\''+fallbackImage+'\'"><span class="event-status-badge-modern '+statusClass+'">'+statusBadge+'</span></div><div class="event-body-modern"><div class="event-title-modern">'+escapeHtml(event.title)+'</div><div class="event-details-modern">'+
    '<div class="detail-item-modern"><i class="fas fa-calendar-day"></i> <span class="detail-label">'+t('eventDate')+'</span> <span class="detail-value">'+dateFormatted+'</span></div>'+
    '<div class="detail-item-modern"><i class="fas fa-clock"></i> <span class="detail-label">'+t('eventTime')+'</span> <span class="detail-value">'+timeFormatted+'</span></div>'+
    '<div class="detail-item-modern"><i class="fas fa-map-marker-alt"></i> <span class="detail-label">'+t('locationLabel')+'</span> <span class="detail-value">'+escapeHtml(event.location||'Online')+'</span></div>'+
    '<div class="detail-item-modern"><span style="font-size:1rem;">'+countryFlag+'</span> <span class="detail-label">'+t('countryLabel')+'</span> <span class="detail-value">'+escapeHtml(countryDisplay)+'</span></div>'+
    '<div class="detail-item-modern"><i class="fas fa-ticket-alt"></i> <span class="detail-label">'+t('tickets')+' Sold</span> <span class="detail-value">'+ticketSold+'</span></div>'+
    '<div class="detail-item-modern"><i class="fas fa-users"></i> <span class="detail-label">'+t('seatsLeft')+'</span> <span class="detail-value">'+event.seatsLeft+'/'+event.seatsTotal+'</span></div>'+ (durationDisplay?'<div class="detail-item-modern" style="grid-column:1/2;"><i class="fas fa-hourglass-half"></i> <span class="detail-label">'+t('duration')+'</span> <span class="detail-value">'+durationDisplay+'</span></div>':'')+
    '<div class="detail-item-modern" style="grid-column:'+(durationDisplay?'2':'1')+'/-1;"><i class="fas fa-tags"></i> <span class="detail-label">'+t('ticketTypes')+'</span> <span class="detail-value" style="font-size:0.7rem;">'+escapeHtml(typesDisplay)+'</span></div></div>'+ 
    '<div class="event-footer-modern"><div class="event-stats-modern"><span><i class="fas fa-eye"></i> '+(event.boosts||0)+' '+t('views')+'</span><span><i class="fas fa-calendar-plus"></i> '+new Date(event.createdAt).toLocaleDateString('en-US',{month:'short',day:'numeric'})+'</span></div><div class="event-actions-modern">'+
    ((!past&&!cancelled)?'<button class="btn-edit-modern" onclick="event.stopPropagation(); openEditEventModal(\''+event.id+'\')"><i class="fas fa-pen"></i> '+t('editEvent')+'</button>':'<button class="btn-edit-modern" style="background:#e5e7eb;color:#6b7280;" onclick="event.stopPropagation(); openEventDetails(\''+event.id+'\')"><i class="fas fa-eye"></i> Voir</button>')+
    '</div></div></div></div>';
}

function initFilters() {
    const cats = ['All', 'Concert', 'Sport', 'Conference', 'Training', 'Cinema', 'Festival', 'Theatre', 'Dance', 'Exhibition', 'Gala', 'Seminar', 'Formation'];
    const container = document.getElementById('filtersContainer');
    if (!container) return;
    container.innerHTML = cats.map(c => '<div class="filter-chip ' + (c === currentFilter ? 'active' : '') + '" data-category="' + c + '">' + (c === 'All' ? t('all') : escapeHtml(translateCategory(c))) + '</div>').join('');
    document.querySelectorAll('.filter-chip').forEach(chip => chip.addEventListener('click', function() { currentFilter = this.dataset.category; initFilters(); renderEventsByCategory(); }));
}

function updateUserInfo() {
    const composedName = [currentUser.first_name, currentUser.last_name].filter(Boolean).join(' ').trim();
    const safeStoredName = currentUser.display_name || currentUser.username || (currentUser.name && !/^\d{4,}$/.test(String(currentUser.name).trim()) ? currentUser.name : '');
    const displayName = composedName || safeStoredName || t('betixMember');
    document.getElementById('sidebarName') && (document.getElementById('sidebarName').textContent = displayName);
    document.getElementById('profileNameDisplay') && (document.getElementById('profileNameDisplay').textContent = displayName);
    document.getElementById('sidebarWallet') && (document.getElementById('sidebarWallet').textContent = currentUser.wallet ? 'Connected' : t('notConnected'));
    document.getElementById('sidebarAvatarText') && (document.getElementById('sidebarAvatarText').textContent = (displayName || 'U')[0].toUpperCase());
    document.getElementById('profileWalletDisplay') && (document.getElementById('profileWalletDisplay').textContent = currentUser.wallet || t('notConnected'));
    document.getElementById('memberSince') && (document.getElementById('memberSince').textContent = currentUser.memberSince || '2026');
    updateConnectButtons();
    const piSignInBtn = document.getElementById('sidebarPiSignInBtn');
    if (piSignInBtn) piSignInBtn.style.display = currentUser.wallet ? 'none' : 'flex';
    updateSidebarNotifBadge();
    updateUITranslations();
    updateScanButtonVisibility();
}

function updateProfilePage() {
    const userId = currentUser.piUid || currentUser.wallet;
    const myEvents = events.filter(e => e.organizer === userId || e.organizerPiUid === userId || e.organizerName === currentUser.name);
    const userTickets = tickets.filter(t => t.userWallet === userId || t.buyerWallet === userId);
    const userRatings = ratings.filter(r => r.userWallet === userId || r.userWallet === currentUser.name);
    document.getElementById('myEventsCount') && (document.getElementById('myEventsCount').textContent = myEvents.length);
    document.getElementById('ticketCount') && (document.getElementById('ticketCount').textContent = userTickets.length);
    document.getElementById('historyCount') && (document.getElementById('historyCount').textContent = tickets.filter(t => (usedTickets.indexOf(t.id) !== -1 || new Date(t.eventDate) <= new Date()) && (t.userWallet === userId || t.buyerWallet === userId)).length);
    document.getElementById('ratedCount') && (document.getElementById('ratedCount').textContent = userRatings.length);
    const publishedList = document.getElementById('profilePublishedEventsList');
    if (publishedList) {
        publishedList.innerHTML = myEvents.length
            ? myEvents.slice().sort((a,b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0)).map(renderEventCard).join('')
            : '<p class="betix-public-empty">You have not published any events yet.</p>';
    }
    document.getElementById('profileRatingDisplay') && (document.getElementById('profileRatingDisplay').textContent = userRatings.length);
    document.getElementById('profileLoyaltyDisplay') && (document.getElementById('profileLoyaltyDisplay').textContent = currentUser.loyaltyPoints || 0);
    updateUserInfo();
    updateScanButtonVisibility();
    const bioField = document.getElementById('betixOwnBio');
    if (bioField) bioField.value = currentUser.bio || '';
    const profileCountry = document.getElementById('betixProfileCountry');
    if (profileCountry) profileCountry.textContent = currentUser.country || currentUser.address || '—';
    const countryRow = document.getElementById('betixProfileCountryRow');
    if (countryRow) countryRow.style.display = (currentUser.country || currentUser.address) ? 'flex' : 'none';
    const bioLabel = document.getElementById('betixOwnBioLabel');
    if (bioLabel) bioLabel.textContent = t('bio');
    const saveBioBtn = document.getElementById('betixSaveBioBtn');
    if (saveBioBtn) saveBioBtn.textContent = t('saveBio');
}

function userHasPublishedEvents() {
    if (!currentUser.wallet && !currentUser.piUid) return false;
    const userId = currentUser.piUid || currentUser.wallet;
    return events.some(e => e.organizer === userId || e.organizerPiUid === userId || e.organizerName === currentUser.name);
}

function updateScanButtonVisibility() {
    const scanBtn = document.getElementById('scanMenuItem');
    if (!scanBtn) return;
    scanBtn.style.display = userHasPublishedEvents() ? 'block' : 'none';
}

// ============================================================
// ADMIN
// ============================================================
function initAdmin() {
    const adminItem = document.getElementById('adminMenuItem');
    if (adminItem) adminItem.style.display = window.betixAdminVerified === true ? 'block' : 'none';
    const logo = document.querySelector('.logo');
    if (logo && !logo.dataset.adminNoticeBound) {
        logo.dataset.adminNoticeBound = 'true';
        logo.addEventListener('click', function() {
            logoClickCount++;
            if (logoClickCount >= 5) {
                logoClickCount = 0;
                adminServerLogin();
            }
        });
    }
}

async function adminServerLogin() {
    if (window.betixAdminVerified === true) {
        showToast('Administration', 'Vous êtes déjà connecté.', 'info');
        return;
    }
    if (!window.Pi || typeof window.Pi.authenticate !== 'function') {
        showToast('Pi Browser requis', 'Ouvrez Betix dans Pi Browser pour vérifier votre identité.', 'error');
        return;
    }
    const adminCode = String(window.prompt('Entrez le code administrateur Betix :') || '').trim();
    if (!adminCode) return;
    try {
        const auth = await window.Pi.authenticate(['username'], function() {});
        if (!auth || !auth.accessToken) throw new Error('Connexion Pi requise.');
        let response;
        try {
            response = await fetch('https://api.betix-app.com/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + auth.accessToken },
                body: JSON.stringify({ adminCode })
            });
        } catch (networkError) {
            throw new Error('Impossible de joindre le serveur administrateur. Vérifiez Render et les autorisations CORS.');
        }
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.success) throw new Error(result.message || 'Authentification refusée.');
        window.betixAdminVerified = true;
        window.betixAdminUsername = result.username || auth.user?.username || '';
        const adminItem = document.getElementById('adminMenuItem');
        if (adminItem) adminItem.style.display = 'block';
        localStorage.setItem('betix_admin_last_login', new Date().toLocaleString());
        localStorage.setItem('betix_admin_login_count', String((parseInt(localStorage.getItem('betix_admin_login_count') || '0', 10) || 0) + 1));
        showToast('Administration', 'Identité Pi et code vérifiés. Attention : les autorisations de données dépendent aussi des politiques RLS Supabase.', 'success');
        showPage('admin');
    } catch (error) {
        window.betixAdminVerified = false;
        showToast('Connexion administrateur refusée', error.message || 'Échec de la vérification.', 'error');
    }
}

function addAdminLog(action, details) {
    const log = { id: Date.now(), timestamp: new Date().toISOString(), date: new Date().toLocaleString('en-US'), user: currentUser.wallet || 'Local Admin', action, details: details || '' };
    adminLogs.unshift(log);
    if (adminLogs.length > 500) adminLogs = adminLogs.slice(0, 500);
    localStorage.setItem('betix_admin_logs', JSON.stringify(adminLogs));
    renderAdminLogs();
}

function renderAdminLogs() { renderAdminLogsFiltered(); }

function adminClearLogs() {
    if (confirm('Clear all connection logs?')) {
        adminLogs = [];
        localStorage.setItem('betix_admin_logs', JSON.stringify(adminLogs));
        renderAdminLogs();
        addAdminLog('Logs cleared', 'All logs were deleted');
        alert(t('logsCleared'));
    }
}

function startAdminSession() {
    addAdminLog('Admin login', 'Access to administration interface');
    localStorage.setItem('betix_admin_last_login', new Date().toLocaleString('en-US'));
    const loginCount = parseInt(localStorage.getItem('betix_admin_login_count') || 0) + 1;
    localStorage.setItem('betix_admin_login_count', loginCount);
    adminSessionTimer = 1800;
    updateAdminTimerDisplay();
    if (adminTimerInterval) clearInterval(adminTimerInterval);
    adminTimerInterval = setInterval(() => {
        adminSessionTimer--;
        updateAdminTimerDisplay();
        if (adminSessionTimer <= 0) { clearInterval(adminTimerInterval); adminTimerInterval = null; adminLogout(); }
    }, 1000);
    document.addEventListener('click', resetAdminTimer);
    document.addEventListener('keydown', resetAdminTimer);
    document.addEventListener('scroll', resetAdminTimer);
}

function resetAdminTimer() { if (adminTimerInterval) { adminSessionTimer = 1800; updateAdminTimerDisplay(); } }

function updateAdminTimerDisplay() {
    const display = document.getElementById('adminSessionTimer');
    if (display) {
        const minutes = Math.floor(adminSessionTimer / 60);
        const seconds = adminSessionTimer % 60;
        display.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
        display.style.color = adminSessionTimer < 300 ? '#ef4444' : adminSessionTimer < 600 ? '#f59e0b' : '#F5B400';
    }
}

function adminLogout() {
    if (adminTimerInterval) { clearInterval(adminTimerInterval); adminTimerInterval = null; }
    document.removeEventListener('click', resetAdminTimer);
    document.removeEventListener('keydown', resetAdminTimer);
    document.removeEventListener('scroll', resetAdminTimer);
    addAdminLog('Admin logout', 'Session ended');
    window.betixAdminVerified = false;
    window.betixAdminUsername = '';
    localStorage.removeItem('betix_admin_password');
    const adminBtn = document.getElementById('adminMenuItem');
    if (adminBtn) adminBtn.style.display = 'none';
    alert(t('adminSessionEnded'));
    showPage('home');
}

function adminChangePassword() {
    const newPassword = document.getElementById('adminNewPassword').value;
    const confirmPassword = document.getElementById('adminConfirmPassword').value;
    const message = document.getElementById('adminPasswordMessage');
    if (!newPassword || newPassword.length < 6) { message.textContent = t('passwordMin'); message.style.color = '#ef4444'; return; }
    if (newPassword !== confirmPassword) { message.textContent = t('passwordsDontMatch'); message.style.color = '#ef4444'; return; }
    message.textContent = 'Le changement de code doit être effectué côté serveur (Render).';
    message.style.color = '#f59e0b';
    document.getElementById('adminNewPassword').value = '';
    document.getElementById('adminConfirmPassword').value = '';
    addAdminLog('Password changed', 'Admin password was updated');
    setTimeout(() => { message.textContent = ''; }, 3000);
}

async function adminSaveSettings() {
    const commission = parseFloat(document.getElementById('adminCommission').value);
    const serviceFee = parseFloat(document.getElementById('adminServiceFee').value);
    const piRate = parseFloat(document.getElementById('adminPiRate').value);
    if (isNaN(commission) || commission < 0 || commission > 100) { alert('Commission must be between 0 and 100'); return; }
    if (isNaN(serviceFee) || serviceFee < 0 || serviceFee > 100) { alert('Service Fee must be between 0 and 100'); return; }
    if (isNaN(piRate) || piRate <= 0) { alert('Pi Rate must be greater than 0'); return; }
    const settings = { commissionPercent: commission, serviceFeePercent: serviceFee, piRate: piRate };
    const success = await saveAppSettings(settings);
    const msg = document.getElementById('adminSettingsMessage');
    if (success) {
        msg.textContent = t('settingsSaved');
        msg.style.color = '#10b981';
        renderEventsByCategory();
        updateProfilePage();
    } else {
        msg.textContent = t('errorSavingSettings');
        msg.style.color = '#ef4444';
    }
    setTimeout(() => { msg.textContent = ''; }, 4000);
}

// ============================================================
// ADMIN USERS – Tableau enrichi (avec toutes les colonnes)
// ============================================================
async function loadAllUsersFromSupabase() {
    try {
        const { data: users, error: usersError } = await supabaseClient.from('users').select('*').order('created_at', { ascending: false });
        if (usersError) throw usersError;
        const { data: eventsData, error: eventsError } = await supabaseClient.from('events').select('organizer_pi_uid');
        if (eventsError) throw eventsError;
        const eventCounts = {};
        eventsData.forEach(ev => {
            const uid = ev.organizer_pi_uid;
            if (uid) eventCounts[uid] = (eventCounts[uid] || 0) + 1;
        });
        return users.map(user => ({ ...user, events_created: eventCounts[user.pi_uid] || 0 }));
    } catch (error) {
        console.error('Error loading users from Supabase:', error);
        return [];
    }
}

async function renderAdminUsers() {
    const container = document.getElementById('adminUsersList');
    if (!container) return;
    const users = await loadAllUsersFromSupabase();
    allUsersCache = users;
    document.getElementById('adminUserCount').innerText = users.length;
    if (!users || users.length === 0) {
        container.innerHTML = '<p style="color: var(--gray); text-align:center; padding:20px;">' + t('noUsers') + '</p>';
        return;
    }
    let html = '<div style="margin-bottom: 12px; display: flex; justify-content: flex-end;">' +
        '<button class="btn-secondary" onclick="refreshUsersList()" style="padding: 6px 16px; font-size: 0.85rem;">' +
            '<i class="fas fa-sync"></i> Refresh' +
        '</button>' +
    '</div>' +
    '<table style="width:100%; border-collapse: collapse; font-size: 0.8rem;">' +
        '<thead>' +
            '<tr style="background: #f3f4f6; color: #1f2937;">' +
                '<th style="padding: 10px 8px; text-align: left;">Name</th>' +
                '<th style="padding: 10px 8px; text-align: left;">Email</th>' +
                '<th style="padding: 10px 8px; text-align: left;">Phone</th>' +
                '<th style="padding: 10px 8px; text-align: left;">Address</th>' +
                '<th style="padding: 10px 8px; text-align: left;">Country</th>' +
                '<th style="padding: 10px 8px; text-align: left;">Wallet</th>' +
                '<th style="padding: 10px 8px; text-align: center;">Events</th>' +
            '</tr>' +
        '</thead>' +
        '<tbody>';
    users.forEach(user => {
        const fullName = (user.first_name ? user.first_name + ' ' : '') + (user.last_name || '') || 'User';
        const email = user.email || '—';
        const phone = user.phone_number || '—';
        const address = user.address || '—';
        const country = user.country || '—';
        const wallet = user.wallet || user.pi_uid || '—';
        const events = user.events_created || 0;

        html += '<tr style="border-bottom: 1px solid #e5e7eb;">' +
            '<td style="padding: 8px 6px;">' + escapeHtml(fullName) + '</td>' +
            '<td style="padding: 8px 6px;">' + escapeHtml(email) + '</td>' +
            '<td style="padding: 8px 6px;">' + escapeHtml(phone) + '</td>' +
            '<td style="padding: 8px 6px;">' + escapeHtml(address) + '</td>' +
            '<td style="padding: 8px 6px;">' + escapeHtml(country) + '</td>' +
            '<td style="padding: 8px 6px; font-family: monospace; font-size: 0.7rem;">' + escapeHtml(wallet) + '</td>' +
            '<td style="padding: 8px 6px; text-align: center;">' + events + '</td>' +
        '</tr>';
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}

async function refreshUsersList() {
    await renderAdminUsers();
    addAdminLog('Users refreshed', 'List updated');
}

async function loadAdminPage() {
    if (window.betixAdminVerified !== true) { showToast('Accès refusé','Authentification administrateur côté serveur requise.','error'); showPage('home'); return; }
    document.getElementById('adminUserCount').innerText=allUsersCache.length||0;
    document.getElementById('adminTicketCount').innerText=adminTicketsCache.length||tickets.length;
    document.getElementById('adminEventCount').innerText=events.length;
    document.getElementById('adminLastLogin').textContent=localStorage.getItem('betix_admin_last_login')||'Never';
    document.getElementById('adminLoginCount').textContent=localStorage.getItem('betix_admin_login_count')||0;
    const passwordDisplay = document.getElementById('adminCurrentPasswordDisplay');
    if (passwordDisplay) passwordDisplay.textContent = '••••••••';
    const commissionField = document.getElementById('adminCommission');
    const serviceFeeField = document.getElementById('adminServiceFee');
    const piRateField = document.getElementById('adminPiRate');
    if (commissionField) commissionField.value = appSettings.commissionPercent;
    if (serviceFeeField) serviceFeeField.value = appSettings.serviceFeePercent;
    if (piRateField) piRateField.value = appSettings.piRate;
    await loadAdminTickets(); refreshAdminDashboard(); renderAdminSlides(); await renderAdminUsers(); renderAdminLogsFiltered(); renderAdminRefunds(); initAdminTabs(); if(!adminTimerInterval)startAdminSession();
    const eventSearch=document.getElementById('adminEventSearch'), eventSort=document.getElementById('adminEventSort');
    if(eventSearch&&!eventSearch._bound){eventSearch.addEventListener('input',()=>{adminEventsCurrentPage=1;renderAdminEventsFiltered();});eventSearch._bound=true;}
    if(eventSort&&!eventSort._bound){eventSort.addEventListener('change',()=>{adminEventsCurrentPage=1;renderAdminEventsFiltered();});eventSort._bound=true;}
    const logSearch=document.getElementById('adminLogSearch'), logType=document.getElementById('adminLogType'), logDate=document.getElementById('adminLogDate');
    [logSearch,logType,logDate].forEach(el=>{if(el&&!el._bound){el.addEventListener('input',renderAdminLogsFiltered);el.addEventListener('change',renderAdminLogsFiltered);el._bound=true;}});
    const userSearch=document.getElementById('adminUserSearch'); if(userSearch&&!userSearch._bound){userSearch.addEventListener('input',function(){filterAdminUsers(this.value);});userSearch._bound=true;}
    const rs=document.getElementById('adminRefundSearch'), rf=document.getElementById('adminRefundFilter'); [rs,rf].forEach(el=>{if(el&&!el._bound){el.addEventListener('input',renderAdminRefunds);el.addEventListener('change',renderAdminRefunds);el._bound=true;}});
}

function filterAdminUsers(query) {
    const container = document.getElementById('adminUsersList');
    if (!container) return;
    const rows = container.querySelectorAll('tbody tr');
    const search = query.toLowerCase().trim();
    rows.forEach(row => {
        if (search === '' || row.textContent.toLowerCase().includes(search)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function renderAdminEvents() {
    const container = document.getElementById('adminEventsList');
    if (!container) return;
    if (events.length === 0) { container.innerHTML = '<p style="color: var(--gray); text-align:center; padding:20px;">' + t('noEventsAdmin') + '</p>'; return; }
    container.innerHTML = events.map(e => {
        const typesDisplay = 'Standard: ' + (e.ticketTypes?.standard?.price || 0).toFixed(6) + ' Pi';
        return '<div class="admin-event-item"><div class="event-info"><strong>' + escapeHtml(e.title) + '</strong><small>' + e.category + ' | ' + (e.pays || e.country || 'France') + ' | ' + e.seatsLeft + '/' + e.seatsTotal + ' tickets | ' + new Date(e.date).toLocaleDateString('en-US') + '</small><small>Ticket Types: ' + typesDisplay + '</small><small>Organizer: ' + escapeHtml(e.organizerName || e.organizer) + '</small></div><div class="event-actions"><button class="admin-delete-btn" onclick="adminDeleteEvent(\'' + e.id + '\')">Cancel</button></div></div>';
    }).join('');
}

function adminDeleteEvent(id) {
    if (confirm('Delete this event?')) {
        events = events.filter(e => e.id !== id);
        saveEvents();
        deleteEventFromSupabase(id);
        renderAdminEvents(); renderEventsByCategory();
        document.getElementById('adminEventCount').innerText = events.length;
        addAdminLog('Event deleted', 'ID: ' + id);
        alert(t('eventDeleted'));
    }
}

function adminDeleteAllEvents() {
    if (confirm('Delete ALL events? This action is irreversible.')) {
        events = [];
        saveEvents();
        renderAdminEvents(); renderEventsByCategory();
        document.getElementById('adminEventCount').innerText = 0;
        addAdminLog('All events deleted', 'Mass deletion');
        alert(t('allEventsDeleted'));
    }
}

function initAdminTabs() {
    const tabs=document.querySelectorAll('.admin-tab');
    const contents={events:document.getElementById('adminTabEvents'),slides:document.getElementById('adminTabSlides'),users:document.getElementById('adminTabUsers'),logs:document.getElementById('adminTabLogs'),refunds:document.getElementById('adminTabRefunds'),settings:document.getElementById('adminTabSettings')};
    tabs.forEach(tab=>{ if(tab._betixBound)return; tab.addEventListener('click',function(){tabs.forEach(t=>t.classList.remove('active'));this.classList.add('active');Object.values(contents).forEach(c=>c&&c.classList.remove('active'));if(contents[this.dataset.tab])contents[this.dataset.tab].classList.add('active');if(this.dataset.tab==='refunds')renderAdminRefunds();});tab._betixBound=true; });
}

// ============================================================
// TRANSACTION PROCESSED ET PAST EVENT POPUPS
// ============================================================
let transactionProcessedTimer = null;
let transactionProcessedSeconds = 0;

// NOUVELLE FONCTION openTransactionProcessedPopup avec deux boutons
function openTransactionProcessedPopup(seconds) {
    transactionProcessedSeconds = seconds || 5;
    document.getElementById('timerSeconds').textContent = transactionProcessedSeconds;
    const popup = document.getElementById('transactionProcessedPopup');
    popup.style.display = 'flex';
    popup.classList.add('show');
    if (transactionProcessedTimer) clearInterval(transactionProcessedTimer);
    transactionProcessedTimer = setInterval(() => {
        transactionProcessedSeconds--;
        document.getElementById('timerSeconds').textContent = Math.max(0, transactionProcessedSeconds);
        if (transactionProcessedSeconds <= 0) {
            clearInterval(transactionProcessedTimer);
            transactionProcessedTimer = null;
        }
    }, 1000);

    // Attacher les événements aux boutons (clonage pour éviter les doublons)
    const homeBtn = document.getElementById('transactionProcessedHomeBtn');
    const viewBtn = document.getElementById('transactionProcessedViewTicketsBtn');
    if (homeBtn) {
        const newHomeBtn = homeBtn.cloneNode(true);
        homeBtn.parentNode.replaceChild(newHomeBtn, homeBtn);
        newHomeBtn.addEventListener('click', function() {
            closeTransactionProcessedPopup();
            showPage('home');
        });
    }
    if (viewBtn) {
        const newViewBtn = viewBtn.cloneNode(true);
        viewBtn.parentNode.replaceChild(newViewBtn, viewBtn);
        newViewBtn.addEventListener('click', function() {
            closeTransactionProcessedPopup();
            showPage('tickets');
            setTimeout(() => {
                renderTickets();
            }, 300);
        });
    }
}

function closeTransactionProcessedPopup() {
    const popup = document.getElementById('transactionProcessedPopup');
    popup.classList.remove('show');
    popup.style.display = 'none';
    if (transactionProcessedTimer) {
        clearInterval(transactionProcessedTimer);
        transactionProcessedTimer = null;
    }
}

function openPastEventPopup() {
    const popup = document.getElementById('pastEventPopup');
    if (popup) popup.style.display = 'flex';
}

function closePastEventPopup() {
    const popup = document.getElementById('pastEventPopup');
    if (popup) popup.style.display = 'none';
}

// ============================================================
// CHAT
// ============================================================
function initChat() {
    const widget = document.getElementById('chatWidget');
    const btn = document.getElementById('chatFloatBtn');
    const close = document.getElementById('chatCloseBtn');
    const send = document.getElementById('chatSendBtn');
    const input = document.getElementById('chatInput');
    const msgs = document.getElementById('chatMessages');
    if (!widget) return;
    function load() {
        if (!msgs) return;
        msgs.innerHTML = '';
        if (!chatMessages || chatMessages.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'chat-message support';
            empty.innerHTML = '<div class="message-bubble">Hello! How can we help you today?</div>';
            msgs.appendChild(empty);
            return;
        }
        chatMessages.forEach(m => addMessage(m));
    }
    function addMessage(m) {
        if (!msgs) return;
        const d = document.createElement('div');
        d.className = 'chat-message ' + (m.isUser ? 'user' : 'support');
        d.innerHTML = '<div class="message-bubble">' + escapeHtml(m.text) + '</div><span class="message-time">' + m.time + '</span>';
        msgs.appendChild(d);
        msgs.scrollTop = msgs.scrollHeight;
    }
    if (btn) btn.addEventListener('click', function() { widget.classList.toggle('open'); });
    if (close) close.addEventListener('click', function() { widget.classList.remove('open'); });
    function sendMsg() {
        const msg = input.value.trim();
        if (!msg) return;
        const newMsg = { id: Date.now(), text: msg, sender: currentUser.wallet || currentUser.name, isUser: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), timestamp: new Date().toISOString() };
        chatMessages.push(newMsg);
        saveChatMessages();
        addMessage(newMsg);
        input.value = '';
        setTimeout(() => {
            let resp = "Thank you! Quick response by email: betixservices@gmail.com";
            if (msg.toLowerCase().includes('ticket')) resp = "Your tickets are in the 'My Tickets' section.";
            else if (msg.toLowerCase().includes('payment')) resp = "Payments are secured via Pi Network.";
            const auto = { id: Date.now() + 1, text: resp, sender: 'Betix Support', isUser: false, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), timestamp: new Date().toISOString() };
            chatMessages.push(auto);
            saveChatMessages();
            addMessage(auto);
        }, 1000);
    }
    if (send) send.addEventListener('click', sendMsg);
    if (input) input.addEventListener('keypress', function(e) { if (e.key === 'Enter') sendMsg(); });
    load();
}

function initLegalModals() {
    const modal = document.getElementById('legalModal'), content = document.getElementById('modalContent'), close = document.querySelector('#legalModal .modal-close');
    if (close) close.onclick = function() { modal.classList.remove('show'); };
    window.onclick = function(e) { if (e.target === modal) modal.classList.remove('show'); };
}

function handleLogoClick() {
    // Keep the existing hidden admin gesture, but do not show an informational popup.
    logoClickCount++;
    if (logoClickCount >= 5) {
        logoClickCount = 0;
    }
}

function showLegal(type) {
    const modal = document.getElementById('legalModal');
    const content = document.getElementById('modalContent');
    const closeBtn = document.getElementById('legalModalClose');
    const texts = {
        terms: '<h2>Terms of Service</h2><p><strong>Last updated:</strong> June 2026</p><p>Welcome to Betix. By using our platform, you agree to these terms.</p><h3>1. Acceptance of Terms</h3><p>By accessing and using Betix, you accept and agree to be bound by these Terms of Service.</p><h3>2. User Accounts</h3><p>You must connect a valid Pi Network wallet to use certain features. You are responsible for maintaining the security of your wallet.</p><h3>3. Events and Tickets</h3><p>Organizers are responsible for the accuracy of event information. Tickets are digital and non-transferable.</p><h3>4. Payments</h3><p>All payments are made in Pi cryptocurrency. Transactions are final and irreversible.</p><h3>5. Cancellations</h3><p>Organizers may cancel events. In such cases, tickets will be refunded in Pi.</p><h3>6. Prohibited Activities</h3><p>You may not use Betix for illegal activities, fraud, or to distribute harmful content.</p><h3>7. Limitation of Liability</h3><p>Betix is provided "as is" without warranties of any kind. We are not liable for any damages arising from your use of the platform.</p><h3>8. Changes to Terms</h3><p>We reserve the right to modify these terms at any time. Continued use constitutes acceptance of changes.</p><h3>9. Contact</h3><p>For questions about these terms, contact us at betixservices@gmail.com</p>',
        privacy: '<h2>Privacy Policy</h2><p><strong>Last updated:</strong> June 2026</p><p>Betix is committed to protecting your privacy. This policy explains how we collect, use, and protect your personal information.</p><h3>1. Information We Collect</h3><p>We collect information you provide directly, such as your Pi wallet address, name, and profile photo. We also collect usage data and device information.</p><h3>2. How We Use Information</h3><p>We use your information to provide and improve our services, process transactions, communicate with you, and ensure platform security.</p><h3>3. Data Storage</h3><p>Your data is stored securely on our servers. We use encryption to protect your personal information.</p><h3>4. Data Sharing</h3><p>We do not sell your personal information. We may share data with service providers who assist us in operating the platform.</p><h3>5. Your Rights</h3><p>You have the right to access, correct, or delete your personal data. Contact us to exercise these rights.</p><h3>6. Cookies</h3><p>We use cookies to improve your experience. You can control cookie preferences in your browser settings.</p><h3>7. Security</h3><p>We implement security measures to protect your data from unauthorized access, alteration, or disclosure.</p><h3>8. Children\'s Privacy</h3><p>Our platform is not directed at children under 13. We do not knowingly collect data from children.</p><h3>9. Changes to Policy</h3><p>We may update this policy from time to time. We will notify you of significant changes.</p><h3>10. Contact</h3><p>For privacy concerns, contact us at betixservices@gmail.com</p>',
        cookies: '<h2>Cookie Policy</h2><p><strong>Last updated:</strong> June 2026</p><p>This policy explains how Betix uses cookies and similar technologies.</p><h3>1. What are Cookies</h3><p>Cookies are small text files stored on your device that help us provide and improve our services.</p><h3>2. Types of Cookies We Use</h3><p><strong>Essential Cookies:</strong> Required for basic platform functionality.</p><p><strong>Preference Cookies:</strong> Remember your language and settings preferences.</p><p><strong>Analytics Cookies:</strong> Help us understand how users interact with our platform.</p><h3>3. Managing Cookies</h3><p>You can control cookies through your browser settings. Disabling cookies may affect platform functionality.</p><h3>4. Third-Party Cookies</h3><p>We may use third-party services that set their own cookies. We do not control these cookies.</p><h3>5. Updates</h3><p>We may update this policy periodically. Please check back regularly for changes.</p><h3>6. Contact</h3><p>For questions about our cookie policy, contact us at betixservices@gmail.com</p>',
        legal: '<h2>Legal Notices</h2><p><strong>Last updated:</strong> June 2026</p><h3>1. Publisher</h3><p>Betix is a decentralized event platform built on Pi Network.</p><h3>2. Contact Information</h3><p>Email: betixservices@gmail.com</p><p>Website: betixapp.vercel.app</p><h3>3. Intellectual Property</h3><p>All content on this platform, including text, images, and logos, is the property of Betix and protected by copyright laws.</p><h3>4. Disclaimer</h3><p>Information provided on this platform is for general informational purposes only. We do not guarantee the accuracy or completeness of information.</p><h3>5. Governing Law</h3><p>These legal notices are governed by the laws of the jurisdiction where Betix operates.</p><h3>6. Dispute Resolution</h3><p>Any disputes arising from your use of the platform shall be resolved through arbitration in accordance with applicable laws.</p>'
    };
    if (content) content.innerHTML = texts[type] || '<p>Information in progress</p>';
    if (modal) modal.classList.add('show');
    if (closeBtn) closeBtn.onclick = function() { modal.classList.remove('show'); };
    window.onclick = function(e) { if (e.target === modal) modal.classList.remove('show'); };
}

function clearAllData() { if (confirm(t('clearDataConfirm'))) { localStorage.clear(); location.reload(); } }
function toggleDarkMode(e) { if (e.target.checked) { document.body.classList.add('dark-mode'); localStorage.setItem('darkMode', 'true'); } else { document.body.classList.remove('dark-mode'); localStorage.setItem('darkMode', 'false'); } }

// ============================================================
// INITIALISATION DE L'APPLICATION
// ============================================================
async function initApp() {
    try {
        showEventSkeletons(6);
        const savedUser = localStorage.getItem('betix_user');
        if (savedUser) try { const userData = JSON.parse(savedUser); if (userData.wallet || userData.piUid) { currentUser = userData; piUser = { username: userData.wallet || userData.piUid }; } } catch(e) {}
        
        const localProfile = loadLocalProfile();
        Object.keys(localProfile).forEach(key => {
            if (localProfile[key] !== undefined) {
                currentUser[key] = localProfile[key];
            }
        });
        if (localProfile.profile_completed) currentUser.profile_completed = true;

        // Apply a verified OAuth identity after restoring local profile data.
        // Preserve existing Betix profile fields and use Pi username for legacy relations.
        restorePiSignInIdentity();
        saveUser();
        initBetixAuthGate();

        // The entry screen is handled by betixAuthGate. Do not show a second legacy loader/page.
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('hidden');
            loader.style.display = 'none';
        }
        await loadAppSettings();
        detectLanguage();
        syncSettingsLanguageSelector();
        loadUsedTickets();
        if (!events || events.length === 0) { events = []; saveEvents(); }
        initCountrySelectors();
        calculateLoyaltyPoints();
        initFilters();
        renderEventsByCategory();
        updateUserInfo();
        updateProfilePage();
        updateNotifBadgeHeader();
        initAdmin();
        initChat();
        initLegalModals();
        const dark = document.getElementById('darkModeToggle');
        if (localStorage.getItem('darkMode') === 'true') { if (dark) dark.checked = true; document.body.classList.add('dark-mode'); }
        if (dark) dark.addEventListener('change', toggleDarkMode);
        loadHeroSlides();
        renderAdminLogs();
        setupTicketTypesUI();
        initCharCounters();
        // Admin navigation stays hidden until server-side authentication is implemented.
        populateProfileCountrySelect();
        if (currentUser.wallet) {
            await loadProfileData();
            if (window.piSignInIdentity) {
                await syncUserToSupabase();
            }
            checkAndNotifyProfileCompletion();
            await loadAllFromSupabase();
            if (currentUser.wallet || currentUser.piUid) initRealtimeNotifications();
        } else {
            await loadAllFromSupabase();
            if (currentUser.wallet || currentUser.piUid) initRealtimeNotifications();
        }
        setInterval(() => { updateExpiredTickets(); }, 300000);
        
        document.getElementById('saveProfileBtn')?.addEventListener('click', openProfileReview);
        document.getElementById('profileReviewEditBtn')?.addEventListener('click', closeProfileReview);
        document.getElementById('profileReviewConfirmBtn')?.addEventListener('click', confirmProfileSave);
        document.getElementById('profileReviewClose')?.addEventListener('click', closeProfileReview);
        document.getElementById('editProfileBtn')?.addEventListener('click', function() { enableEditMode(true); });
        document.getElementById('verifyEmailBtn')?.addEventListener('click', verifyEmail);
        document.getElementById('verifyPhoneBtn')?.addEventListener('click', verifyPhone);

        const backBtn = document.getElementById('backBtn');
        if (backBtn) {
            backBtn.addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); goBack(); return false; });
            const homePage = document.getElementById('homePage');
            if (homePage && homePage.style.display !== 'none') { backBtn.classList.add('hidden'); backBtn.style.display = 'none'; } else { backBtn.classList.remove('hidden'); backBtn.style.display = 'flex'; }
        }
        document.getElementById('closeSidebarBtn') && document.getElementById('closeSidebarBtn').addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); closeSidebar(); });
        document.getElementById('overlay') && document.getElementById('overlay').addEventListener('click', function() { closeSidebar(); });
        const eventForm = document.getElementById('eventForm');
        const searchInput = document.getElementById('searchInput');
        const clearDataBtn = document.getElementById('clearDataBtn');
        updateConnectButtons();
        document.getElementById('confirmPublishBtn') && document.getElementById('confirmPublishBtn').addEventListener('click', confirmPublishEvent);
        document.getElementById('confirmBuyBtn') && document.getElementById('confirmBuyBtn').addEventListener('click', confirmPurchaseFromPopup);
        const ticketQuantityInput = document.getElementById('ticketQuantity');
        if (ticketQuantityInput) {
            ticketQuantityInput.addEventListener('input', updateTicketTotal);
            ticketQuantityInput.addEventListener('change', updateTicketTotal);
        }
        // Suppression de l'ancien écouteur sur transactionProcessedOkBtn car le bouton n'existe plus
        // document.getElementById('transactionProcessedOkBtn')?.addEventListener('click', closeTransactionProcessedPopup); // <- à supprimer
        
        const adminAddSlideBtn = document.getElementById('adminAddSlideBtn');
        const adminSaveSlideBtn = document.getElementById('adminSaveSlideBtn');
        const adminCancelSlideBtn = document.getElementById('adminCancelSlideBtn');
        const adminImageInput = document.getElementById('adminSlideImageInput');
        const adminUploadBox = document.getElementById('adminUploadBox');
        const adminPreview = document.getElementById('adminSlidePreview');
        if (adminAddSlideBtn) adminAddSlideBtn.addEventListener('click', function() { adminShowSlideForm(-1); });
        if (adminSaveSlideBtn) adminSaveSlideBtn.addEventListener('click', adminSaveSlide);
        if (adminCancelSlideBtn) adminCancelSlideBtn.addEventListener('click', adminCancelSlideForm);
        if (adminImageInput && adminUploadBox) {
            adminImageInput.addEventListener('change', function() {
                const file = this.files[0];
                if (file && file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) { adminPreview.src = e.target.result; adminPreview.style.display = 'block'; adminUploadBox.classList.add('has-image'); };
                    reader.readAsDataURL(file);
                }
            });
            adminUploadBox.addEventListener('click', function(e) { if (e.target.tagName !== 'INPUT') adminImageInput.click(); });
        }
        if (eventForm) eventForm.addEventListener('submit', createEvent);
        if (searchInput) searchInput.addEventListener('input', function(e) { clearTimeout(searchTimeout); searchTimeout = setTimeout(() => { searchQuery = e.target.value.toLowerCase().trim(); renderEventsByCategory(); }, 300); });
        if (clearDataBtn) clearDataBtn.addEventListener('click', clearAllData);
        document.querySelectorAll('.image-input-modern').forEach(input => {
            const index = parseInt(input.dataset.index);
            input.addEventListener('change', function(e) { if (this.files && this.files[0]) handleImageUploadModern(this.files[0], index); });
            const box = document.getElementById('uploadBox' + (index + 1));
            if (box) {
                box.addEventListener('dragover', function(e) { e.preventDefault(); this.classList.add('dragover'); });
                box.addEventListener('dragleave', function(e) { e.preventDefault(); this.classList.remove('dragover'); });
                box.addEventListener('drop', function(e) {
                    e.preventDefault(); this.classList.remove('dragover');
                    const files = e.dataTransfer.files;
                    const inputFile = this.querySelector('.image-input-modern');
                    if (files && files.length > 0 && inputFile) { inputFile.files = files; inputFile.dispatchEvent(new Event('change')); }
                });
            }
        });
        document.querySelectorAll('.sidebar-item').forEach(item => item.addEventListener('click', function() { const page = this.dataset.page; if (page) showPage(page); closeSidebar(); }));
        bindActivityListeners();
        setInterval(() => { if (currentUser.wallet) { saveUser(); } }, 30000);
        setTimeout(() => syncAllToSupabase(), 2000);
        setInterval(() => { syncAllToSupabase(); retryPendingTickets(); }, 60000);
        window.addEventListener('beforeunload', () => { syncAllToSupabase(); retryPendingTickets(); });
        if (currentUser.wallet && isSessionExpired()) disconnectPi();
        document.getElementById('adminSaveSettingsBtn')?.addEventListener('click', adminSaveSettings);
        document.getElementById('confirmPurchaseFinalBtn')?.addEventListener('click', function() {
            document.getElementById('confirmPurchasePopup').style.display = 'none';
            if (confirmPurchaseResolve) {
                confirmPurchaseResolve(true);
                confirmPurchaseResolve = null;
            }
        });
        // Le listener sur transactionProcessedOkBtn a été supprimé, la nouvelle fonction gère les boutons
        document.getElementById('viewUpcomingEventsBtn')?.addEventListener('click', function() {
            closePastEventPopup();
            showPage('home');
            setTimeout(() => {
                const eventsSection = document.querySelector('.events-container');
                if (eventsSection) { eventsSection.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
            }, 300);
        });
        // Ads are requested only after follow, confirmed purchase or logout.
    } catch (error) {
        console.error('Init error:', error);
        const loader = document.getElementById('loader');
        const main = document.getElementById('main-content');
        if (loader && main) { loader.style.display = 'none'; main.style.display = 'block'; }
    }
}

// ============================================================
// EXPOSITION DES FONCTIONS GLOBALES
// ============================================================
window.syncAllToSupabase = syncAllToSupabase;
window.loadAllFromSupabase = loadAllFromSupabase;
window.forceRefreshData = forceRefreshData;
window.updateSyncStatus = updateSyncStatus;
window.saveEventToSupabase = saveEventToSupabase;
window.saveTicketToSupabase = saveTicketToSupabase;
window.saveUserToSupabase = saveUserToSupabase;
window.loadEventsFromSupabase = loadEventsFromSupabase;
window.loadTicketsFromSupabase = loadTicketsFromSupabase;
window.loadHeroSlides = loadHeroSlides;
window.saveHeroSlideToSupabase = saveHeroSlideToSupabase;
window.deleteHeroSlideFromSupabase = deleteHeroSlideFromSupabase;
window.uploadHeroImage = uploadHeroImage;
window.adminSaveSettings = adminSaveSettings;
window.loadAppSettings = loadAppSettings;
window.saveAppSettings = saveAppSettings;
window.downloadTicketPDF = downloadTicketPDF;
window.downloadTicketPNG = downloadTicketPNG;
window.viewTicketModal = viewTicketModal;
window.shareEvent = shareEvent;
window.shareTicket = shareTicket;
window.openConfirmPurchasePopup = openConfirmPurchasePopup;
window.openTransactionProcessedPopup = openTransactionProcessedPopup;
window.openPastEventPopup = openPastEventPopup;
window.openQuantityPopup = openQuantityPopup;
window.requireLogin = requireLogin;
window.requireProfileComplete = requireProfileComplete;
window.retryPendingTickets = retryPendingTickets;
window.renderAdminUsers = renderAdminUsers;
window.refreshUsersList = refreshUsersList;
window.loadAllUsersFromSupabase = loadAllUsersFromSupabase;
window.deleteNotification = deleteNotification;
window.clearAllNotifications = clearAllNotifications;



// ============================================================
// ÉTAPE 3/4 – ADMIN DASHBOARD, REFUNDS, REALTIME, SKELETONS
// ============================================================
async function loadAdminTickets() {
    const cached=getCachedData('betix_admin_cached_tickets',CACHE_DURATION_TICKETS);
    if(cached){adminTicketsCache=cached;return cached;}
    try{
        const {data,error}=await supabaseClient.from('tickets').select('*').order('purchase_date',{ascending:false});
        if(error)throw error;
        adminTicketsCache=(data||[]).map(t=>({id:t.id,eventId:t.event_id,eventTitle:t.event_title||'Event',buyerName:t.buyer_name||'Anonymous',buyerEmail:t.buyer_email||'',buyerPhone:t.buyer_phone||'',buyerWallet:t.buyer_pi_uid||'',price:t.price||0,status:t.status||'Valid',purchaseDate:t.purchase_date,transactionId:t.transaction_id,category:t.category||''}));
        setCachedData('betix_admin_cached_tickets',adminTicketsCache); return adminTicketsCache;
    }catch(e){console.error('Admin tickets error:',e);adminTicketsCache=tickets||[];return adminTicketsCache;}
}
function computeAdminStats(){const source=adminTicketsCache.length?adminTicketsCache:tickets;const totalRevenue=source.filter(t=>t.status!=='Refunded').reduce((s,t)=>s+(parseFloat(t.price)||0),0);const buyers=new Set(source.map(t=>t.buyerWallet||t.buyerEmail).filter(Boolean));const activeEvents=events.filter(e=>!isEventPast(e)&&e.status!=='cancelled').length;document.getElementById('kpiRevenue')&&(document.getElementById('kpiRevenue').textContent=totalRevenue.toFixed(4)+' Pi');document.getElementById('kpiTicketsSold')&&(document.getElementById('kpiTicketsSold').textContent=source.length);document.getElementById('kpiUniqueBuyers')&&(document.getElementById('kpiUniqueBuyers').textContent=buyers.size);document.getElementById('kpiActiveEvents')&&(document.getElementById('kpiActiveEvents').textContent=activeEvents);return{totalRevenue,ticketsSold:source.length,uniqueBuyers:buyers.size,activeEvents};}
function renderRevenueChart(){const c=document.getElementById('revenueChart');if(!c||typeof Chart==='undefined')return;const source=adminTicketsCache.length?adminTicketsCache:tickets;const labels=[],values=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);d.setHours(0,0,0,0);const n=new Date(d);n.setDate(n.getDate()+1);labels.push(d.toLocaleDateString('en-US',{month:'short',day:'numeric'}));values.push(source.filter(t=>{const pd=new Date(t.purchaseDate||0);return t.status!=='Refunded'&&pd>=d&&pd<n;}).reduce((s,t)=>s+(parseFloat(t.price)||0),0));}if(revenueChartInstance)revenueChartInstance.destroy();revenueChartInstance=new Chart(c,{type:'line',data:{labels,datasets:[{label:'Revenue (Pi)',data:values,borderColor:'#10b981',backgroundColor:'rgba(16,185,129,.1)',fill:true,tension:.4,pointRadius:3}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true},x:{grid:{display:false}}}}});}
function renderCategoryChart(){const c=document.getElementById('categoryChart');if(!c||typeof Chart==='undefined')return;const source=adminTicketsCache.length?adminTicketsCache:tickets,counts={};source.forEach(t=>{const e=events.find(x=>String(x.id)===String(t.eventId));const cat=(e&&e.category)||t.category||'Other';counts[cat]=(counts[cat]||0)+1;});const labels=Object.keys(counts),values=Object.values(counts);if(categoryChartInstance)categoryChartInstance.destroy();categoryChartInstance=new Chart(c,{type:'doughnut',data:{labels,datasets:[{data:values,backgroundColor:['#0B1F5C','#F5B400','#10b981','#3b82f6','#8b5cf6','#ef4444','#f59e0b','#06b6d4'],borderWidth:2,borderColor:'#fff'}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{font:{size:11}}}}}});}
function getFilteredAdminEvents(){const search=(document.getElementById('adminEventSearch')?.value||'').toLowerCase().trim(),sort=document.getElementById('adminEventSort')?.value||'date_desc';let filtered=events.filter(e=>!search||(String(e.title||'').toLowerCase().includes(search)||String(e.category||'').toLowerCase().includes(search)||String(e.organizerName||'').toLowerCase().includes(search)));const sales={};(adminTicketsCache.length?adminTicketsCache:tickets).forEach(t=>sales[t.eventId]=(sales[t.eventId]||0)+1);filtered.sort((a,b)=>sort==='date_asc'?new Date(a.date)-new Date(b.date):sort==='sales_desc'?(sales[b.id]||0)-(sales[a.id]||0):sort==='revenue_desc'?((sales[b.id]||0)*(parseFloat(b.price)||0))-((sales[a.id]||0)*(parseFloat(a.price)||0)):new Date(b.date)-new Date(a.date));return{filtered,salesByEvent:sales};}
function renderAdminEventsFiltered(){
    const container=document.getElementById('adminEventsList');if(!container)return;
    const {filtered,salesByEvent}=getFilteredAdminEvents();
    if(!filtered.length){container.innerHTML='<div class="betix-admin-empty"><strong>No publications to display</strong><p>Try Refresh Data or clear the search filter. If the list remains empty, check the Supabase events query and permissions.</p></div>';const p=document.getElementById('adminEventsPagination');if(p)p.innerHTML='';return;}
    const totalPages=Math.ceil(filtered.length/ADMIN_EVENTS_PER_PAGE);if(adminEventsCurrentPage>totalPages)adminEventsCurrentPage=totalPages;
    const page=filtered.slice((adminEventsCurrentPage-1)*ADMIN_EVENTS_PER_PAGE,adminEventsCurrentPage*ADMIN_EVENTS_PER_PAGE);
    container.innerHTML=page.map(e=>{
        const sold=salesByEvent[e.id]||0,revenue=(sold*(parseFloat(e.price)||0)).toFixed(4),past=isEventPast(e),cancelled=e.status==='cancelled';
        const badge=cancelled?'<span class="badge-status cancelled">Cancelled</span>':past?'<span class="badge-status badge-expired">Ended</span>':'<span class="badge-status badge-used">Active</span>';
        const image=(Array.isArray(e.images)&&e.images[0])||e.image||e.image_url||'';
        const thumb=image?'<img class="betix-admin-event-thumb" src="'+escapeHtml(image)+'" alt="" loading="lazy" onerror="this.style.display=\'none\'">':'<div class="betix-admin-event-thumb betix-admin-event-thumb-empty"><i class="fas fa-calendar-alt"></i></div>';
        const id=String(e.id).replace(/'/g,"\\'");
        return '<article class="admin-event-item betix-admin-event-row">'+thumb+'<div class="event-info"><div class="betix-admin-event-heading"><strong>'+escapeHtml(e.title||'Untitled event')+'</strong>'+badge+'</div><small>'+escapeHtml(e.category||'Other')+' · '+escapeHtml(e.pays||e.country||'—')+' · '+(e.date&&!isNaN(new Date(e.date).getTime())?new Date(e.date).toLocaleDateString():'Date not set')+'</small><small>Price: '+(parseFloat(e.price)||0).toFixed(6)+' Pi · Seats: '+(Number(e.seatsLeft)||0)+' available / '+(Number(e.seatsTotal)||0)+' total</small><small>Organizer: '+escapeHtml(e.organizerName||e.organizer||e.organizerPiUid||'—')+'</small><small class="betix-admin-sales"><i class="fas fa-chart-line"></i> '+sold+' sold · '+revenue+' Pi estimated revenue</small><small class="betix-admin-id">ID: '+escapeHtml(String(e.id))+'</small></div><div class="event-actions"><button type="button" class="btn-secondary" onclick="event.stopPropagation();shareEvent(\''+id+'\')"><i class="fas fa-share-alt"></i> Share</button>'+((!past&&!cancelled)?'<button type="button" class="btn-cancel-event" onclick="event.stopPropagation();openCancelEventModal(\''+id+'\')"><i class="fas fa-ban"></i> Cancel</button>':'')+'<button type="button" class="admin-delete-btn" onclick="event.stopPropagation();adminDeleteEvent(\''+id+'\')">Delete</button></div></article>';
    }).join('');
    const p=document.getElementById('adminEventsPagination');if(p){let h=totalPages>1?'<button '+(adminEventsCurrentPage===1?'disabled':'')+' onclick="goToAdminEventsPage('+(adminEventsCurrentPage-1)+')">‹ Previous</button>':'';for(let i=1;i<=totalPages;i++)h+='<button class="'+(adminEventsCurrentPage===i?'active':'')+'" onclick="goToAdminEventsPage('+i+')">'+i+'</button>';if(totalPages>1)h+='<button '+(adminEventsCurrentPage===totalPages?'disabled':'')+' onclick="goToAdminEventsPage('+(adminEventsCurrentPage+1)+')">Next ›</button>';p.innerHTML=h;}
}
function goToAdminEventsPage(page){adminEventsCurrentPage=page;renderAdminEventsFiltered();document.getElementById('adminEventsList')?.scrollIntoView({behavior:'smooth',block:'start'});}
function downloadCSV(filename,rows){const csv=rows.map(row=>row.map(cell=>'"'+String(cell??'').replace(/"/g,'""')+'"').join(',')).join('\n');const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'}),link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=filename;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),0);}
function exportEventsCSV(){if(!events.length){showToast('Export','Aucun événement à exporter.','info');return;}const sales={};(adminTicketsCache.length?adminTicketsCache:tickets).forEach(t=>sales[t.eventId]=(sales[t.eventId]||0)+1);const rows=[['ID','Titre','Catégorie','Pays','Date','Lieu','Prix (Pi)','Places totales','Places vendues','Revenu (Pi)','Statut','Organisateur']];events.forEach(e=>{const sold=sales[e.id]||0;rows.push([e.id,e.title,e.category,e.pays||e.country,new Date(e.date).toISOString(),e.location,(parseFloat(e.price)||0).toFixed(6),e.seatsTotal||0,sold,(sold*(parseFloat(e.price)||0)).toFixed(6),e.status||'active',e.organizerName||e.organizer||'']);});downloadCSV('betix_events_'+Date.now()+'.csv',rows);showToast('Export réussi',events.length+' événements exportés.','success');}
function exportTicketsCSV(){const source=adminTicketsCache.length?adminTicketsCache:tickets;if(!source.length){showToast('Export','Aucun ticket à exporter.','info');return;}const rows=[['ID','Événement','Acheteur','Email','Téléphone','Prix (Pi)','Statut','Date achat','Transaction ID']];source.forEach(t=>rows.push([t.id,t.eventTitle,t.buyerName,t.buyerEmail,t.buyerPhone,(parseFloat(t.price)||0).toFixed(6),t.status||'Valid',t.purchaseDate?new Date(t.purchaseDate).toISOString():'',t.transactionId||'']));downloadCSV('betix_tickets_'+Date.now()+'.csv',rows);showToast('Export réussi',source.length+' tickets exportés.','success');}
function exportUsersCSV(){const users=allUsersCache||[];if(!users.length){showToast('Export','Aucun utilisateur à exporter.','info');return;}const rows=[['Nom','Email','Téléphone','Adresse','Pays','Wallet','Événements créés']];users.forEach(u=>rows.push([((u.first_name||'')+' '+(u.last_name||'')).trim()||'User',u.email||'',u.phone_number||'',u.address||'',u.country||'',u.wallet||u.pi_uid||'',u.events_created||0]));downloadCSV('betix_users_'+Date.now()+'.csv',rows);showToast('Export réussi',users.length+' utilisateurs exportés.','success');}
function renderAdminLogsFiltered(){const c=document.getElementById('adminLogsList');if(!c)return;const s=(document.getElementById('adminLogSearch')?.value||'').toLowerCase().trim(),type=(document.getElementById('adminLogType')?.value||'all'),date=(document.getElementById('adminLogDate')?.value||'');const filtered=adminLogs.filter(l=>(!s||[l.user,l.action,l.details].join(' ').toLowerCase().includes(s))&&(type==='all'||String(l.action||'').toLowerCase().includes(type.toLowerCase()))&&(!date||String(l.timestamp||'').slice(0,10)===date));if(!filtered.length){c.innerHTML='<p style="text-align:center;padding:20px;color:var(--gray);">Aucun log trouvé.</p>';return;}c.innerHTML=filtered.map(l=>'<div class="admin-log-item"><div><span class="log-user">'+escapeHtml(l.user||'')+'</span> <span class="log-action">'+escapeHtml(l.action||'')+'</span>'+(l.details?' <span style="color:var(--gray);font-size:.8rem;">'+escapeHtml(l.details)+'</span>':'')+'</div><span class="log-time">'+escapeHtml(l.date||'')+'</span></div>').join('');}
function refreshAdminDashboard(){computeAdminStats();renderRevenueChart();renderCategoryChart();renderAdminEventsFiltered();const ec=document.getElementById('adminEventCount');if(ec)ec.textContent=(events||[]).length;const tc=document.getElementById('adminTicketCount');if(tc)tc.textContent=(adminTicketsCache||tickets||[]).length;}

// ---------- REFUNDS ----------
function openCancelEventModal(eventId){const event=events.find(e=>String(e.id)===String(eventId));if(!event){showToast('Erreur','Événement introuvable.','error');return;}const userId=currentUser.piUid||currentUser.wallet;if(event.organizer!==userId&&event.organizerPiUid!==userId&&!public_isAdmin()){showToast('Accès refusé','Vous n’êtes pas l’organisateur.','error');return;}const eventTickets=(adminTicketsCache.length?adminTicketsCache:tickets).filter(t=>String(t.eventId)===String(eventId)&&t.status!=='Refunded');const total=eventTickets.reduce((s,t)=>s+(parseFloat(t.price)||0),0);cancelEventId=eventId;document.getElementById('cancelEventReason').value='';document.getElementById('cancelEventTicketCount').textContent=eventTickets.length;document.getElementById('cancelEventRefundAmount').textContent=total.toFixed(6)+' Pi';const ta=document.getElementById('cancelEventReason');const counter=document.getElementById('cancelReasonCounter');if(ta){ta.oninput=()=>{const r=200-ta.value.length;counter.textContent=r+' caractères restants';counter.style.color=r<20?'#dc2626':'#6b7280';};}document.getElementById('cancelEventModal').classList.add('show');}
function closeCancelEventModal(){document.getElementById('cancelEventModal')?.classList.remove('show');cancelEventId=null;}
function public_isAdmin(){return window.betixAdminVerified === true;}
async function confirmCancelEvent(){if(!cancelEventId)return;const reason=document.getElementById('cancelEventReason').value.trim();if(reason.length<5){showToast('Raison requise','Veuillez indiquer une raison (5 caractères min).','error');return;}const event=events.find(e=>String(e.id)===String(cancelEventId));if(!event)return;const btn=document.getElementById('confirmCancelEventBtn');btn.disabled=true;btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Annulation…';try{const now=new Date().toISOString();const {error:eventErr}=await supabaseClient.from('events').update({status:'cancelled',cancelled_at:now,cancellation_reason:reason,updated_at:now}).eq('id',event.id);if(eventErr)throw eventErr;event.status='cancelled';event.cancelledAt=now;event.cancellationReason=reason;const source=(adminTicketsCache.length?adminTicketsCache:tickets).filter(t=>String(t.eventId)===String(event.id)&&t.status!=='Refunded');if(source.length){const refunds=source.map(t=>({ticket_id:t.id,event_id:event.id,buyer_pi_uid:t.buyerWallet||'',buyer_name:t.buyerName||'Unknown',amount:parseFloat(t.price)||0,status:'pending',reason,created_at:now}));const {error:re}=await supabaseClient.from('refunds').insert(refunds);if(re)throw re;for(const ticket of source){const {error:te}=await supabaseClient.from('tickets').update({status:'Refunded',refunded:true}).eq('id',ticket.id);if(te)throw te;ticket.status='Refunded';ticket.refunded=true;const buyerId=ticket.buyerWallet;if(buyerId)await supabaseClient.from('notifications').insert({user_id:buyerId,message:'L’événement "'+event.title+'" a été annulé. Raison : '+reason+'. Votre remboursement est en cours.',type:'warning',read:false});}}addAdminLog('Événement annulé','"'+event.title+'" – '+source.length+' remboursement(s)');clearCache('betix_cached_events');clearCache('betix_cached_tickets_*');clearCache('betix_admin_cached_tickets');closeCancelEventModal();renderEventsByCategory();renderMyEvents();renderTickets();renderHistory();await loadAdminTickets();refreshAdminDashboard();renderAdminRefunds();showToast('Événement annulé',source.length+' remboursement(s) créé(s).','success');}catch(err){console.error('Cancel error:',err);showToast('Erreur',err.message||'Impossible d’annuler.','error');}finally{btn.disabled=false;btn.innerHTML='<i class="fas fa-ban"></i> Confirmer l’annulation';}}
async function renderAdminRefunds(){const c=document.getElementById('adminRefundsList');if(!c)return;const search=(document.getElementById('adminRefundSearch')?.value||'').toLowerCase().trim(),filter=document.getElementById('adminRefundFilter')?.value||'all';try{const {data,error}=await supabaseClient.from('refunds').select('*').order('created_at',{ascending:false});if(error)throw error;const filtered=(data||[]).filter(r=>(filter==='all'||r.status===filter)&&(!search||[r.buyer_name,r.ticket_id,r.event_id,r.reason].join(' ').toLowerCase().includes(search)));if(!filtered.length){c.innerHTML='<p style="text-align:center;padding:20px;color:#6b7280;">Aucun remboursement trouvé.</p>';return;}c.innerHTML='<div style="overflow-x:auto;"><table class="refunds-table"><thead><tr><th>Ticket ID</th><th>Événement</th><th>Acheteur</th><th>Montant</th><th>Statut</th><th>Date</th><th>Action</th></tr></thead><tbody>'+filtered.map(r=>{const e=events.find(x=>String(x.id)===String(r.event_id));const badge=r.status==='pending'?'<span class="refund-status pending"><i class="fas fa-clock"></i> En attente</span>':'<span class="refund-status processed"><i class="fas fa-check"></i> Traité</span>';const action=r.status==='pending'?'<button class="btn-mark-refunded" onclick="markRefundProcessed(\''+String(r.id).replace(/'/g,'\\\'')+'\')"><i class="fas fa-check"></i> Marquer traité</button>':'<button class="btn-mark-refunded" disabled>✓ Traité</button>';return '<tr><td style="font-family:monospace;font-size:.7rem;">'+escapeHtml(String(r.ticket_id||'').slice(0,12))+'…</td><td>'+escapeHtml(e?e.title:String(r.event_id||''))+'</td><td>'+escapeHtml(r.buyer_name||'—')+'</td><td style="color:#10b981;font-weight:700;">'+(parseFloat(r.amount)||0).toFixed(6)+' Pi</td><td>'+badge+'</td><td style="font-size:.7rem;color:#6b7280;">'+new Date(r.created_at).toLocaleDateString('en-US')+'</td><td>'+action+'</td></tr>';}).join('')+'</tbody></table></div>';}catch(err){console.error('renderAdminRefunds error:',err);c.innerHTML='<p style="text-align:center;color:#dc2626;">Erreur de chargement.</p>';}}
async function markRefundProcessed(refundId){try{const {error}=await supabaseClient.from('refunds').update({status:'processed',processed_at:new Date().toISOString()}).eq('id',refundId);if(error)throw error;addAdminLog('Remboursement traité','ID: '+refundId);renderAdminRefunds();showToast('Remboursement','Marqué comme traité.','success');}catch(err){showToast('Erreur',err.message||'Impossible de mettre à jour le remboursement.','error');}}
async function exportRefundsCSV(){try{const {data,error}=await supabaseClient.from('refunds').select('*').order('created_at',{ascending:false});if(error)throw error;if(!data?.length){showToast('Export','Aucun remboursement.','info');return;}const rows=[['ID','Ticket ID','Event ID','Acheteur','Montant (Pi)','Statut','Raison','Créé le','Traité le']];data.forEach(r=>rows.push([r.id,r.ticket_id,r.event_id,r.buyer_name,(parseFloat(r.amount)||0).toFixed(6),r.status,r.reason||'',new Date(r.created_at).toISOString(),r.processed_at?new Date(r.processed_at).toISOString():'']));downloadCSV('betix_refunds_'+Date.now()+'.csv',rows);showToast('Export réussi',data.length+' remboursements exportés.','success');}catch(e){showToast('Export','Impossible de charger les remboursements.','error');}}

// ---------- REALTIME ----------
function updateRealtimeIndicator(connected){const el=document.getElementById('rtIndicator');if(!el)return;el.className='rt-indicator'+(connected?'':' disconnected');el.innerHTML='<span class="pulse-dot"></span>'+(connected?'Temps réel actif':'Déconnecté');}
function initRealtimeNotifications(){const userIdentifier=currentUser.piUid||currentUser.wallet;if(!userIdentifier||!supabaseClient?.channel)return;if(realtimeChannel)supabaseClient.removeChannel(realtimeChannel);realtimeChannel=supabaseClient.channel('betix-realtime-'+String(userIdentifier)).on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:'user_id=eq.'+String(userIdentifier)},payload=>{const n=payload.new;if(!n)return;const exists=notifications.some(x=>String(x.id)===String(n.id));if(exists)return;notifications.unshift({id:String(n.id),message:n.message,type:n.type||'info',read:Boolean(n.read),date:n.created_at||new Date().toISOString()});saveNotifications();updateNotifBadgeHeader();updateSidebarNotifBadge();showToast('🔔 Notification',n.message,n.type==='warning'?'error':'success');}).on('postgres_changes',{event:'UPDATE',schema:'public',table:'events'},payload=>{const u=payload.new;if(!u)return;const ev=events.find(e=>String(e.id)===String(u.id));if(ev){ev.status=u.status||ev.status;ev.cancelledAt=u.cancelled_at||ev.cancelledAt;ev.cancellationReason=u.cancellation_reason||ev.cancellationReason;if(u.standard_sold!==undefined){ev.standardSold=Number(u.standard_sold)||0;ev.standardSeats=Number(u.standard_seats??ev.standardSeats??ev.seatsTotal)||0;ev.standardLeft=Math.max(0,ev.standardSeats-ev.standardSold);ev.seatsTotal=Number(u.max_tickets??ev.seatsTotal)||ev.standardSeats;ev.seatsLeft=Math.max(0,ev.seatsTotal-ev.standardSold);}}clearCache('betix_cached_events');renderEventsByCategory();if(u.status==='cancelled')showToast('Événement annulé','"'+(u.title||'Événement')+'" a été annulé.','error');}).on('postgres_changes',{event:'INSERT',schema:'public',table:'tickets'},payload=>{const t=payload.new;if(!t)return;const owner=currentUser.piUid||currentUser.wallet;if(String(t.buyer_pi_uid)===String(owner)){clearCache('betix_cached_tickets_'+owner);loadTicketsFromSupabase(owner).then(data=>{tickets=data;localStorage.setItem('betix_tickets',JSON.stringify(tickets));renderTickets();renderHistory();});showToast('Nouvelle vente','Votre achat de ticket a été enregistré.','success');}}).on('postgres_changes',{event:'UPDATE',schema:'public',table:'tickets'},payload=>{const row=payload.new;if(!row)return;const owner=currentUser.piUid||currentUser.wallet;if(String(row.buyer_pi_uid)===String(owner)){clearCache('betix_cached_tickets_'+owner);loadTicketsFromSupabase(owner).then(data=>{tickets=data;localStorage.setItem('betix_tickets',JSON.stringify(tickets));renderTickets();renderHistory();});}}).subscribe(status=>{console.log('Realtime status:',status);updateRealtimeIndicator(status==='SUBSCRIBED');});}

// ---------- SKELETONS ----------
function getEventSkeletonHTML(){return '<div class="event-skeleton"><div class="sk-image skeleton"></div><div class="sk-body"><div class="sk-title skeleton"></div><div class="sk-line skeleton"></div><div class="sk-line medium skeleton"></div><div class="sk-info-box skeleton"></div><div class="sk-line short skeleton"></div><div class="sk-btn skeleton"></div></div></div>';}
function showEventSkeletons(count=6){const c=document.getElementById('eventsByCategory');if(!c)return;let h='<div class="events-grid-centered">';for(let i=0;i<count;i++)h+=getEventSkeletonHTML();c.innerHTML=h+'</div>';}
function showMyEventsSkeletons(count=3){const c=document.getElementById('myEventsList');if(!c)return;let h='<div class="my-events-grid">';for(let i=0;i<count;i++)h+='<div class="my-event-skeleton"><div class="sk-image skeleton"></div><div class="sk-body"><div class="sk-title skeleton"></div><div class="sk-block skeleton"></div><div class="sk-footer skeleton"></div></div></div>';c.innerHTML=h+'</div>';}
function showTicketSkeletons(count=2){const c=document.getElementById('ticketsList');if(!c)return;let h='';for(let i=0;i<count;i++)h+='<div class="ticket-skeleton"></div>';c.innerHTML=h;}
function showHistorySkeletons(count=2){const c=document.getElementById('historyList');if(!c)return;let h='';for(let i=0;i<count;i++)h+='<div class="ticket-skeleton"></div>';c.innerHTML=h;}
function showNotificationSkeletons(count=4){const c=document.getElementById('notificationsList');if(!c)return;let h='';for(let i=0;i<count;i++)h+='<div class="notif-skeleton"><div class="sk-avatar skeleton"></div><div class="sk-content"><div class="sk-line skeleton"></div><div class="sk-line short skeleton"></div></div></div>';c.innerHTML=h;}

window.exportEventsCSV=exportEventsCSV;window.exportTicketsCSV=exportTicketsCSV;window.exportUsersCSV=exportUsersCSV;window.goToAdminEventsPage=goToAdminEventsPage;window.refreshAdminDashboard=refreshAdminDashboard;window.renderAdminEventsFiltered=renderAdminEventsFiltered;window.renderAdminLogsFiltered=renderAdminLogsFiltered;window.openCancelEventModal=openCancelEventModal;window.closeCancelEventModal=closeCancelEventModal;window.confirmCancelEvent=confirmCancelEvent;window.renderAdminRefunds=renderAdminRefunds;window.markRefundProcessed=markRefundProcessed;window.exportRefundsCSV=exportRefundsCSV;window.initRealtimeNotifications=initRealtimeNotifications;window.showEventSkeletons=showEventSkeletons;window.showMyEventsSkeletons=showMyEventsSkeletons;window.showTicketSkeletons=showTicketSkeletons;window.showHistorySkeletons=showHistorySkeletons;window.showNotificationSkeletons=showNotificationSkeletons;


// ============================================================
// PI SIGN-IN (OAuth implicit flow) — external-browser identity
// This is deliberately separate from Pi.authenticate(), which remains
// responsible for native Pi Browser payment authorization.
// One authenticated Pi session is shared by the whole Betix app.
// Keep the short-lived bearer token in sessionStorage only (never localStorage).
let betixPiAuthSession = null;

function saveBetixPiAuthSession(auth) {
    if (!auth || !auth.accessToken) return false;
    betixPiAuthSession = {
        accessToken: String(auth.accessToken),
        user: auth.user || null,
        savedAt: Date.now()
    };
    try {
        sessionStorage.setItem('betix_pi_auth_session', JSON.stringify(betixPiAuthSession));
    } catch (_) {}
    return true;
}

function getBetixPiAuthSession() {
    if (betixPiAuthSession?.accessToken) return betixPiAuthSession;
    try {
        const raw = sessionStorage.getItem('betix_pi_auth_session');
        if (raw) {
            const saved = JSON.parse(raw);
            if (saved?.accessToken) {
                betixPiAuthSession = saved;
                return saved;
            }
        }
    } catch (_) {}
    return null;
}

function clearBetixPiAuthSession() {
    betixPiAuthSession = null;
    try { sessionStorage.removeItem('betix_pi_auth_session'); } catch (_) {}
}


function setBetixAuthChromeHidden(hidden) {
    document.body.classList.toggle('betix-auth-required', !!hidden);
    const ids = ['mainHeader', 'bottomNav', 'chatFloatBtn', 'chatWidget'];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (hidden) {
            el.style.setProperty('display', 'none', 'important');
            el.style.setProperty('visibility', 'hidden', 'important');
            el.style.setProperty('pointer-events', 'none', 'important');
        } else {
            el.style.removeProperty('display');
            el.style.removeProperty('visibility');
            el.style.removeProperty('pointer-events');
        }
    });
    const main = document.getElementById('main-content');
    if (main) {
        main.hidden = !!hidden;
        if (hidden) {
            main.style.setProperty('display', 'none', 'important');
            main.style.setProperty('pointer-events', 'none', 'important');
        } else {
            main.style.removeProperty('display');
            main.style.removeProperty('pointer-events');
            main.style.visibility = 'visible';
            main.style.opacity = '1';
        }
    }
}

function closeBetixAuthGate() {
    const gate = document.getElementById('betixAuthGate');
    if (gate) {
        gate.hidden = true;
        gate.removeAttribute('aria-hidden');
    }
    setBetixAuthChromeHidden(false);
    const main = document.getElementById('main-content');
    if (main) {
        main.hidden = false;
        main.style.display = 'block';
        main.style.visibility = 'visible';
        main.style.opacity = '1';
    }
    ['loader', 'globalLoader'].forEach(id => {
        const legacyLoader = document.getElementById(id);
        if (legacyLoader) {
            legacyLoader.classList.add('hidden');
            legacyLoader.style.display = 'none';
            legacyLoader.setAttribute('aria-hidden', 'true');
        }
    });
}

function openBetixAuthGate(message) {
    const gate = document.getElementById('betixAuthGate');
    const feedback = document.getElementById('betixAuthFeedback');
    if (feedback && message) feedback.textContent = message;
    setBetixAuthChromeHidden(true);
    if (gate) {
        gate.hidden = false;
        gate.style.removeProperty('display');
        gate.removeAttribute('aria-hidden');
    }
}


// Shared welcome-screen loading state for BOTH Pi authentication buttons.
function setBetixWelcomeAuthBusy(isBusy, message) {
    const loader = document.getElementById('betixAuthLoading');
    const connectBtn = document.getElementById('betixAuthConnectBtn');
    const piBtn = document.getElementById('betixAuthPiBtn');
    [connectBtn, piBtn].forEach(button => {
        if (!button) return;
        button.disabled = !!isBusy;
        button.classList.toggle('is-loading', !!isBusy);
        button.setAttribute('aria-busy', isBusy ? 'true' : 'false');
    });
    if (loader) {
        loader.hidden = !isBusy;
        loader.setAttribute('aria-hidden', isBusy ? 'false' : 'true');
        const label = loader.querySelector('.betix-auth-loading-label');
        if (label && message) label.textContent = message;
    }
}

// Dedicated first-entry sign-in. It authenticates the Pi identity only,
// allowing users to explore Betix without requesting payment permissions.
async function connectFromWelcomeScreen() {
    const feedback = document.getElementById('betixAuthFeedback');
    const button = document.getElementById('betixAuthConnectBtn');
    if (button?.dataset.busy === '1') return;

    if (button) button.dataset.busy = '1';
    setBetixWelcomeAuthBusy(true, 'Connecting to Pi Network…');
    if (feedback) feedback.textContent = 'Waiting for Pi Browser approval…';

    try {
        const ready = await ensurePiSDKReady();
        const piSdk = window.Pi || (typeof Pi !== 'undefined' ? Pi : null);
        if (!ready || !piSdk || typeof piSdk.authenticate !== 'function') {
            throw new Error('Pi SDK is unavailable. Open Betix inside Pi Browser and try again.');
        }

        // Request identity and payment permissions together during sign-in.
        // This avoids a second Pi permission prompt when the user reaches checkout.
        const auth = await Promise.race([
            piSdk.authenticate(['username', 'payments'], onIncompletePaymentFound),
            new Promise((_, reject) => setTimeout(
                () => reject(new Error('Pi sign-in timed out. Please approve the request in Pi Browser and retry.')),
                60000
            ))
        ]);

        if (!auth?.accessToken || !auth?.user?.username) {
            throw new Error('Pi did not return a valid account. Please approve the sign-in request.');
        }

        saveBetixPiAuthSession(auth);
        piPaymentScopeReady = true;
        piUser = auth.user;
        currentUser.wallet = auth.user.username;
        currentUser.piUid = auth.user.uid || auth.user.user_id || auth.user.username;
        currentUser.name = auth.user.username;
        if (!currentUser.memberSince) currentUser.memberSince = String(new Date().getFullYear());
        if (typeof currentUser.loyaltyPoints !== 'number') currentUser.loyaltyPoints = 0;
        saveUser();

        // Open the application immediately after Pi confirms the identity.
        closeBetixAuthGate();
        const startup = document.getElementById('betixStartupLoader');
        if (startup) startup.style.display = 'none';

        updateUserInfo();
        updateProfilePage();
        updateConnectButtons();
        try { renderEventsByCategory(); } catch (e) { console.warn('[Betix] Initial event render:', e); }

        // Hydrate profile/events in the background; never block the app entrance.
        Promise.resolve().then(async () => {
            try { await loadProfileData(); } catch (e) { console.warn('[Betix] Profile load:', e); }
            try { await syncUserToSupabase(); } catch (e) { console.warn('[Betix] User sync:', e); }
            try { await loadAllFromSupabase(); } catch (e) { console.warn('[Betix] Data load:', e); }
            try { await retryPendingTickets(); } catch (e) { console.warn('[Betix] Pending tickets:', e); }
            try { initRealtimeNotifications(); } catch (e) { console.warn('[Betix] Notifications:', e); }
            try { trackUserConnection(); } catch (e) { console.warn('[Betix] Connection tracking:', e); }
            try { renderEventsByCategory(); } catch (e) { console.warn('[Betix] Event refresh:', e); }
        });

        showToast('Betix', 'Welcome, @' + auth.user.username, 'success');
    } catch (error) {
        console.error('[Betix welcome login] Pi authentication failed:', error);
        if (feedback) feedback.textContent = error?.message || 'Unable to connect. Please try again.';
        openBetixAuthGate();
    } finally {
        if (button) button.dataset.busy = '0';
        setBetixWelcomeAuthBusy(false);
    }
}



function initBetixStartupLoader() {
    const startup = document.getElementById('betixStartupLoader');
    const gate = document.getElementById('betixAuthGate');
    if (!startup) {
        if (!getBetixPiAuthSession()?.accessToken) openBetixAuthGate();
        return;
    }

    const hasSession = !!getBetixPiAuthSession()?.accessToken;
    if (hasSession) {
        startup.style.display = 'none';
        startup.setAttribute('aria-hidden', 'true');
        if (gate) {
            gate.hidden = true;
            gate.setAttribute('aria-hidden', 'true');
        }
        setBetixAuthChromeHidden(false);
        return;
    }

    // Show this single startup spinner for at least four seconds in total.
    // The timer starts at boot, not when slower initialization happens to finish.
    const minimumDisplayMs = 4000;
    const startedAt = window.__betixStartupStartedAt || Date.now();
    const remaining = Math.max(0, minimumDisplayMs - (Date.now() - startedAt));
    startup.style.display = 'flex';
    startup.style.transition = 'opacity .22s ease';
    startup.style.opacity = '1';
    startup.setAttribute('aria-hidden', 'false');
    setBetixAuthChromeHidden(true);

    window.__betixStartupRevealTimer = setTimeout(() => {
        if (getBetixPiAuthSession()?.accessToken) {
            startup.style.display = 'none';
            startup.setAttribute('aria-hidden', 'true');
            if (gate) {
                gate.hidden = true;
                gate.setAttribute('aria-hidden', 'true');
            }
            setBetixAuthChromeHidden(false);
            return;
        }

        if (gate) {
            gate.hidden = false;
            gate.removeAttribute('aria-hidden');
            gate.style.opacity = '1';
            gate.style.transform = 'translateY(0)';
        }
        startup.style.opacity = '0';
        setTimeout(() => {
            startup.style.display = 'none';
            startup.setAttribute('aria-hidden', 'true');
            if (gate) {
                gate.style.removeProperty('transition');
                gate.style.removeProperty('transform');
                gate.style.opacity = '1';
            }
            setBetixAuthChromeHidden(true);
        }, 240);
    }, remaining);
}

function initBetixAuthGate() {
    const connectBtn = document.getElementById('betixAuthConnectBtn');
    const piBtn = document.getElementById('betixAuthPiBtn');
    // Assign a single direct handler instead of relying on a late listener setup.
    // Re-running boot/init safely replaces the same handler and never double-authenticates.
    if (connectBtn) connectBtn.onclick = connectFromWelcomeScreen;
    if (piBtn) piBtn.onclick = connectFromWelcomeScreen;

    const gate = document.getElementById('betixAuthGate');
    const hasSession = !!getBetixPiAuthSession()?.accessToken;
    if (gate) gate.hidden = hasSession;
    setBetixAuthChromeHidden(!hasSession);
}

window.getBetixPiAuthSession = getBetixPiAuthSession;
window.closeBetixAuthGate = closeBetixAuthGate;

const BETIX_PI_SIGNIN_CLIENT_ID = 'eVjASv42g2Z-Vq3L-PpdjK4kVSTeixD514hoE1APuAU';
const BETIX_PI_SIGNIN_REDIRECT_URI = 'https://betix-app.com';
window.piSignInIdentity = window.piSignInIdentity || null;

function createPiOAuthState() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    const bytes = new Uint8Array(24);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

function startPiSignIn() {
    try {
        const button = document.getElementById('sidebarPiSignInBtn');
        if (button) {
            button.disabled = true;
            button.classList.add('loading');
        }

        const state = createPiOAuthState();
        sessionStorage.setItem('betix_pi_oauth_state', state);
        sessionStorage.setItem('betix_pi_oauth_original_search', window.location.search || '');
        sessionStorage.setItem('betix_pi_oauth_started_at', String(Date.now()));

        // Use the documented OAuth implicit endpoint directly. This avoids
        // depending on whether the Pi SDK's optional Pi.signIn helper is present.
        const authorize = new URL('https://accounts.pinet.com/oauth/authorize');
        authorize.searchParams.set('response_type', 'token');
        authorize.searchParams.set('client_id', BETIX_PI_SIGNIN_CLIENT_ID);
        authorize.searchParams.set('redirect_uri', BETIX_PI_SIGNIN_REDIRECT_URI);
        authorize.searchParams.set('scope', 'username wallet_address');
        authorize.searchParams.set('state', state);

        window.location.assign(authorize.toString());
    } catch (error) {
        console.error('Pi Sign-In start failed:', error);
        setBetixWelcomeAuthBusy(false);
        const feedback = document.getElementById('betixAuthFeedback');
        if (feedback) feedback.textContent = error.message || 'Unable to start Pi Sign-In.';
        const button = document.getElementById('sidebarPiSignInBtn');
        if (button) {
            button.disabled = false;
            button.classList.remove('loading');
        }
        if (typeof showToast === 'function') {
            showToast('Pi Sign-In', error.message || 'Unable to start Pi Sign-In.', 'error');
        }
    }
}

async function handlePiSignInCallback() {
    const params = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
    const accessToken = params.get('access_token');
    const oauthError = params.get('error');
    if (!accessToken && !oauthError) return false;

    const expectedState = sessionStorage.getItem('betix_pi_oauth_state');
    const returnedState = params.get('state');
    sessionStorage.removeItem('betix_pi_oauth_state');

    if (!expectedState || !returnedState || returnedState !== expectedState) {
        console.error('Pi Sign-In state validation failed.');
        history.replaceState(null, '', window.location.pathname + (sessionStorage.getItem('betix_pi_oauth_original_search') || ''));
        sessionStorage.removeItem('betix_pi_oauth_original_search');
        sessionStorage.removeItem('betix_pi_oauth_started_at');
        if (typeof showToast === 'function') showToast('Pi Sign-In', 'Security validation failed. Please try again.', 'error');
        return false;
    }

    if (oauthError) {
        history.replaceState(null, '', window.location.pathname + (sessionStorage.getItem('betix_pi_oauth_original_search') || ''));
        sessionStorage.removeItem('betix_pi_oauth_original_search');
        sessionStorage.removeItem('betix_pi_oauth_started_at');
        if (typeof showToast === 'function') showToast('Pi Sign-In', 'Authentication was cancelled or declined: ' + oauthError, 'warning');
        return false;
    }

    try {
        const response = await fetch('https://api.minepi.com/v2/me', {
            method: 'GET',
            headers: { 'Authorization': 'Bearer ' + accessToken, 'Accept': 'application/json' }
        });
        if (!response.ok) throw new Error('Pi identity verification failed (HTTP ' + response.status + ').');
        const me = await response.json();
        if (!me || !me.uid || !me.username) throw new Error('Pi returned an incomplete identity.');

        // Never persist the short-lived bearer token. Keep only the verified identity for this tab.
        const identity = {
            uid: String(me.uid),
            username: String(me.username),
            wallet_address: me.wallet_address ? String(me.wallet_address) : null,
            verifiedAt: new Date().toISOString()
        };
        window.piSignInIdentity = identity;
        saveBetixPiAuthSession({ accessToken, user: me });
        sessionStorage.setItem('betix_pi_signin_identity', JSON.stringify(identity));
        closeBetixAuthGate();
        window.dispatchEvent(new CustomEvent('betix:pi-signin', { detail: identity }));

        // Do not write OAuth uid into piUid: the existing Betix data model uses
        // the Pi username for its users/events/tickets relations. Keep OAuth uid
        // separately for identity traceability and preserve existing profile fields.
        const originalSearch = sessionStorage.getItem('betix_pi_oauth_original_search') || '';
        sessionStorage.removeItem('betix_pi_oauth_original_search');
        sessionStorage.removeItem('betix_pi_oauth_started_at');
        history.replaceState(null, '', window.location.pathname + originalSearch);

        const prefix = currentLang === 'fr' ? 'Identité Pi vérifiée : ' : 'Pi identity verified: ';
        const status = document.getElementById('piSignInStatus');
        if (status) status.textContent = prefix + '@' + identity.username;

        if (typeof showToast === 'function') {
            showToast('Pi Sign-In', (currentLang === 'fr' ? 'Identité Pi vérifiée : @' : 'Pi identity verified: @') + identity.username, 'success');
        }
        return true;
    } catch (error) {
        console.error('Pi Sign-In callback failed:', error);
        const originalSearch = sessionStorage.getItem('betix_pi_oauth_original_search') || '';
        sessionStorage.removeItem('betix_pi_oauth_original_search');
        history.replaceState(null, '', window.location.pathname + originalSearch);
        if (typeof showToast === 'function') showToast('Pi Sign-In', error.message || 'Unable to verify your Pi identity.', 'error');
        return false;
    }
}

function restorePiSignInIdentity() {
    try {
        const raw = sessionStorage.getItem('betix_pi_signin_identity');
        if (!raw) return false;
        const identity = JSON.parse(raw);
        if (!identity || !identity.uid || !identity.username) return false;

        window.piSignInIdentity = identity;

        // OAuth Sign-In confirms the user's identity, but it does not establish
        // the Pi SDK "payments" authorization. Leave piUser unset here so the
        // purchase flow must call Pi.authenticate(['username', 'payments']).
        piUser = null;

        // Bridge Pi Sign-In into Betix's existing logged-in state so the menu
        // no longer stays Guest / Not connected after the OAuth redirect.
        currentUser.wallet = identity.username;
        currentUser.piUid = identity.username;
        currentUser.name = identity.username;
        currentUser.oauthPiUid = identity.uid;
        if (!currentUser.memberSince) currentUser.memberSince = new Date().getFullYear().toString();
        if (typeof saveUser === 'function') saveUser();

        const status = document.getElementById('piSignInStatus');
        if (status) status.textContent = (currentLang === 'fr' ? 'Identité Pi vérifiée : ' : 'Pi identity verified: ') + '@' + identity.username;
        return true;
    } catch (error) {
        console.warn('Could not restore Pi Sign-In identity:', error);
        return false;
    }
}

// ============================================================
// LANCEMENT DE L'APPLICATION
// ============================================================
async function bootBetixApplication() {
    window.__betixStartupStartedAt = Date.now();
    const startup = document.getElementById('betixStartupLoader');
    const gate = document.getElementById('betixAuthGate');

    // Always paint the animated Betix loader first (including iOS Pi Browser).
    if (startup) {
        startup.style.display = 'flex';
        startup.style.opacity = '1';
        startup.setAttribute('aria-hidden', 'false');
    }
    if (gate) {
        gate.hidden = true;
        gate.setAttribute('aria-hidden', 'true');
    }

    // Start the four-second entry sequence immediately. Do not wait for Pi OAuth,
    // SDK readiness, Supabase, or app hydration: any of those can remain pending
    // on mobile networks and must never keep the user on an endless spinner.
    try {
        initBetixAuthGate();
        window.__betixStartupSequenceStarted = true;
        initBetixStartupLoader();
    } catch (loaderError) {
        console.error('[Betix] Startup loader initialization failed:', loaderError);
        if (startup) {
            startup.style.display = 'none';
            startup.setAttribute('aria-hidden', 'true');
        }
        if (gate) {
            gate.hidden = false;
            gate.removeAttribute('aria-hidden');
        }
        setBetixAuthChromeHidden(true);
    }

    try {
        // A fresh app launch must pass through the welcome screen. Preserve the
        // session only when Pi is returning from the OAuth authorization redirect.
        const hash = String(window.location.hash || '');
        const isPiOAuthCallback = /(?:^|[&#])(?:access_token|error)=/.test(hash);
        if (!isPiOAuthCallback) clearBetixPiAuthSession();

        // Process an OAuth return without blocking the already-running loader.
        await handlePiSignInCallback();

        // If OAuth restored a verified session, enter the app immediately.
        if (getBetixPiAuthSession()?.accessToken) {
            if (startup) {
                startup.style.display = 'none';
                startup.setAttribute('aria-hidden', 'true');
            }
            closeBetixAuthGate();
        }

        // Application data hydration continues after the entry screen timer has
        // started; it must not control whether the login screen becomes visible.
        await initApp();
    } catch (error) {
        console.error('[Betix] Application startup error:', error);
        if (typeof showToast === 'function') {
            showToast('Betix', 'Some content could not be loaded. You can still continue.', 'warning');
        }
    } finally {
        const hasSession = !!getBetixPiAuthSession()?.accessToken;
        try { initBetixAuthGate(); } catch (error) {
            console.error('[Betix] Sign-in screen init:', error);
        }

        // For a fresh launch, initBetixStartupLoader already owns the timed
        // transition. Do not hide the gate here: initApp() may finish after the
        // four-second timer has revealed it, especially on slower devices.
        // A no-session startup already scheduled its single four-second
        // transition before app data loading. Do not restart or duplicate it.
        if (hasSession || !window.__betixStartupSequenceStarted) {
            try { initBetixStartupLoader(); } catch (error) {
                console.error('[Betix] Startup loader init:', error);
                if (startup) startup.style.display = 'none';
                if (!hasSession && gate) {
                    gate.hidden = false;
                    gate.removeAttribute('aria-hidden');
                    setBetixAuthChromeHidden(true);
                }
            }
        }
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        try { initBetixAuthGate(); } catch (error) {
            console.error('[Betix] Early sign-in button binding failed:', error);
        }
        bootBetixApplication();
    }, { once: true });
} else {
    try { initBetixAuthGate(); } catch (error) {
        console.error('[Betix] Early sign-in button binding failed:', error);
    }
    bootBetixApplication();
}
window.openPublicProfile=openPublicProfile;window.closePublicProfile=closePublicProfile;window.togglePublicMemberFollow=togglePublicMemberFollow;window.showPublicFollowList=showPublicFollowList;window.showOwnFollowList=showOwnFollowList;

window.connectFromWelcomeScreen = connectFromWelcomeScreen;
window.startPiSignIn = startPiSignIn;
window.handlePiSignInCallback = handlePiSignInCallback;
