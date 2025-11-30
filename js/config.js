// ===================================
// CONFIGURACIÓN DEL SITIO BENESTER
// ===================================
// Este archivo contiene toda la configuración personalizable del sitio.
// Modifica estos valores según tus necesidades.

const SITE_CONFIG = {
    // Información de la Clínica
    clinic: {
        name: 'BENESTER',
        tagline: 'Clínica Estética',
        description: 'Tu bienestar y belleza son nuestra prioridad. Ofrecemos tratamientos de vanguardia con tecnología de última generación.',
    },

    // Información de Contacto
    contact: {
        address: 'Av. Principal 123, Ciudad, País',
        phones: ['+1 234 567 890', '+1 234 567 891'],
        emails: ['info@benester.com', 'contacto@benester.com'],
        whatsapp: '1234567890', // Solo números, sin espacios ni símbolos
        schedule: {
            weekdays: 'Lun - Vie: 9:00 - 20:00',
            saturday: 'Sáb: 9:00 - 14:00',
            sunday: 'Cerrado'
        }
    },

    // Redes Sociales
    social: {
        facebook: 'https://facebook.com/benester',
        instagram: 'https://instagram.com/benester',
        twitter: 'https://twitter.com/benester',
        linkedin: 'https://linkedin.com/company/benester',
        youtube: 'https://youtube.com/@benester'
    },

    // Estadísticas del Hero
    stats: {
        clients: 500,
        experience: 15,
        treatments: 20
    },

    // Servicios
    services: [
        {
            icon: 'bi-stars',
            title: 'Tratamientos Faciales',
            description: 'Rejuvenecimiento facial, limpieza profunda, peeling químico y tratamientos anti-edad personalizados.',
            features: [
                'Limpieza Profunda',
                'Peeling Químico',
                'Hidratación Intensiva',
                'Anti-Edad'
            ],
            featured: false
        },
        {
            icon: 'bi-droplet-half',
            title: 'Tratamientos Corporales',
            description: 'Modelado corporal, reducción de grasa localizada, tratamientos reafirmantes y anti-celulíticos.',
            features: [
                'Cavitación',
                'Radiofrecuencia',
                'Presoterapia',
                'Drenaje Linfático'
            ],
            featured: true
        },
        {
            icon: 'bi-lightning-charge',
            title: 'Medicina Estética',
            description: 'Tratamientos médicos avanzados con tecnología de última generación para resultados visibles.',
            features: [
                'Toxina Botulínica',
                'Rellenos Dérmicos',
                'Mesoterapia',
                'Plasma Rico en Plaquetas'
            ],
            featured: false
        },
        {
            icon: 'bi-heart-pulse',
            title: 'Depilación Láser',
            description: 'Eliminación permanente del vello con tecnología láser de última generación, segura y efectiva.',
            features: [
                'Todas las Zonas',
                'Sin Dolor',
                'Resultados Duraderos',
                'Todo Tipo de Piel'
            ],
            featured: false
        },
        {
            icon: 'bi-gem',
            title: 'Tratamientos Capilares',
            description: 'Recupera la vitalidad de tu cabello con tratamientos especializados y tecnología avanzada.',
            features: [
                'Mesoterapia Capilar',
                'PRP Capilar',
                'Láser Capilar',
                'Tratamientos Anti-Caída'
            ],
            featured: false
        },
        {
            icon: 'bi-eye',
            title: 'Tratamientos de Mirada',
            description: 'Realza tu mirada con tratamientos especializados para pestañas, cejas y contorno de ojos.',
            features: [
                'Lifting de Pestañas',
                'Microblading',
                'Laminado de Cejas',
                'Contorno de Ojos'
            ],
            featured: false
        }
    ],

    // Equipo
    team: [
        {
            name: 'Dra. María González',
            role: 'Directora Médica',
            specialty: 'Medicina Estética',
            image: 'images/team-1.jpg',
            social: {
                instagram: '#',
                linkedin: '#'
            }
        },
        {
            name: 'Dra. Laura Martínez',
            role: 'Especialista',
            specialty: 'Dermatología Estética',
            image: 'images/team-2.jpg',
            social: {
                instagram: '#',
                linkedin: '#'
            }
        },
        {
            name: 'Lic. Ana Rodríguez',
            role: 'Cosmetóloga',
            specialty: 'Tratamientos Faciales',
            image: 'images/team-3.jpg',
            social: {
                instagram: '#',
                linkedin: '#'
            }
        },
        {
            name: 'Lic. Carmen López',
            role: 'Especialista',
            specialty: 'Tratamientos Corporales',
            image: 'images/team-4.jpg',
            social: {
                instagram: '#',
                linkedin: '#'
            }
        }
    ],

    // Testimonios
    testimonials: [
        {
            name: 'Sofía Ramírez',
            treatment: 'Tratamiento Facial',
            image: 'images/client-1.jpg',
            rating: 5,
            text: 'Excelente atención y resultados increíbles. El tratamiento facial superó todas mis expectativas. El equipo es muy profesional y te hacen sentir cómoda en todo momento.'
        },
        {
            name: 'Valentina Torres',
            treatment: 'Modelado Corporal',
            image: 'images/client-2.jpg',
            rating: 5,
            text: 'Los tratamientos corporales son espectaculares. He visto resultados desde la primera sesión. Totalmente recomendado, la mejor inversión en mi bienestar.'
        },
        {
            name: 'Isabella Morales',
            treatment: 'Depilación Láser',
            image: 'images/client-3.jpg',
            rating: 5,
            text: 'La depilación láser ha cambiado mi vida. Sin dolor y con resultados permanentes. El personal es muy amable y profesional. ¡Gracias Benester!'
        }
    ],

    // Galería
    gallery: [
        {
            image: 'images/gallery-1.jpg',
            title: 'Tratamiento Facial',
            description: 'Rejuvenecimiento y luminosidad'
        },
        {
            image: 'images/gallery-2.jpg',
            title: 'Modelado Corporal',
            description: 'Reducción de medidas visible'
        },
        {
            image: 'images/gallery-3.jpg',
            title: 'Medicina Estética',
            description: 'Resultados naturales y duraderos'
        },
        {
            image: 'images/gallery-4.jpg',
            title: 'Depilación Láser',
            description: 'Piel suave y sin vello'
        },
        {
            image: 'images/gallery-5.jpg',
            title: 'Tratamiento Capilar',
            description: 'Cabello revitalizado'
        },
        {
            image: 'images/gallery-6.jpg',
            title: 'Tratamiento de Mirada',
            description: 'Mirada realzada y expresiva'
        }
    ],

    // Mapa de Google (URL del iframe)
    googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093745!2d144.95373631531677!3d-37.81720997975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sau!4v1635832400000!5m2!1sen!2sau',

    // API Endpoints (para cuando conectes con backend)
    api: {
        contact: '/api/contact',
        newsletter: '/api/newsletter'
    },

    // Configuración de Formularios
    forms: {
        enableValidation: true,
        showNotifications: true,
        simulateSubmit: true // Cambiar a false cuando conectes con backend real
    }
};

// Exportar configuración (si usas módulos ES6)
// export default SITE_CONFIG;

// Para uso directo en HTML, la configuración está disponible globalmente
console.log('✅ Configuración del sitio cargada correctamente');
