/* ================================
   TRANSLATIONS (ID / EN)
   Tambah section lain di sini, lalu
   pakai: const { t } = useSettings();
================================ */

const translations = {
    en: {
        nav: {
            home: "Home",
            about: "About",
            skills: "Skills",
            projects: "Projects",
            achievements: "Achievements",
            contact: "Contact",
            toggle: "Toggle navigation",
        },

        controls: {
            language: "Language",
            langId: "Indonesian",
            langEn: "English",
            theme: "Theme",
            light: "Light",
            dark: "Dark",
        },

        hero: {
            welcome: "Welcome,",
            greeting: "I'm Yoga",
            intro:
                "Informatics student passionate about software development, artificial intelligence, and building meaningful digital solutions.",
            resume: "Resume",
            cv: "CV",
            viewResume: "View Resume",
            viewCv: "View CV",
            explore: "Explore My Work",
            profileAlt: "Profile Yoga Pratama",
        },

        about: {
            eyebrow: "ABOUT ME",
            heading: "Turning ideas into",
            headingAccent: "digital experiences.",
            description:
                "I enjoy exploring new technologies, developing practical solutions, and turning ideas into digital products that create real value.",

            education: {
                title: "Education",
                items: [
                    {
                        institution: "Politeknik Negeri Jember",
                        major: "Applied Bachelor's Degree in Informatics Engineering",
                        period: "2023 – Present",
                    },
                    {
                        institution: "Dicoding Academy",
                        major: "Artificial Intelligence",
                        period: "December 2025 – June 2026",
                    },
                ],
            },

            experience: {
                title: "Experience",
                items: [
                    {
                        institution: "PT Artristik Studio Bandung",
                        position: "AI Agent Developer Intern",
                        period: "July 2026 – November 2026",
                    },
                    {
                        institution:
                            "National Polytechnic Informatics Student Competition",
                        position: "Game Application Development",
                        period: "July 2025 – October 2025",
                    },
                ],
            },
        },

        skills: {
            eyebrow: "WHAT I WORK WITH",
            heading: "Tools and",
            headingAccent: "technologies.",
            description:
                "A collection of technologies and tools I use to build applications, develop software, and explore artificial intelligence.",
            levels: {
                advanced: "Advanced",
                intermediate: "Intermediate",
                beginner: "Beginner",
            },
        },

        projects: {
            eyebrow: "WHAT I'VE BUILT",
            heading: "Selected",
            headingAccent: "projects.",
            description:
                "A selection of projects showcasing my experience in artificial intelligence, mobile application development, and software engineering.",
            viewProject: "View Project",
            aboutProject: "About This Project",
            github: "View GitHub Repository",
            company: "Company",
            client: "Client",
            close: "Close project preview",
            prev: "Previous project",
            next: "Next project",
            hint: "Swipe or tap the card",
            items: [
                {
                    name: "Chatbot Agent AI",
                    category: "Artificial Intelligence",
                    description:
                        "A chatbot designed to assist with company operations, specifically in conducting vulnerability assessments using black-box and white-box testing methods.",
                },
                {
                    name: "TrustTok",
                    category: "Artificial Intelligence",
                    description:
                        "An AI-powered TikTok trend analysis system using IndoBERT for product name extraction and Bi-LSTM for sentiment analysis. Designed to identify trending products from massive user comments and help businesses make data-driven inventory decisions.",
                },
                {
                    name: "Amuba Note",
                    category: "Mobile Application",
                    description:
                        "A mobile application for note-taking, built using Flutter and Dart, designed to provide a seamless and efficient user experience.",
                },
            ],
        },

        achievements: {
            eyebrow: "ACHIEVEMENTS",
            heading: "My Achievements",
            description:
                "Recognition and achievements from my academic and technology journey.",
            close: "Close achievement preview",
            items: [
                {
                    title: "2nd Place - Art & Visualization",
                    event: "KMIPN-VII 2025",
                    description:
                        "Achieved second place in the Art & Visualization category at the 2025 National Vocational Student Competition.",
                },
            ],
        },

        contact: {
            eyebrow: "GET IN TOUCH",
            heading: "Let's Connect",
            description:
                "Have a question, project, or collaboration in mind? Send me a message directly through this form. I'd love to hear from you.",
            fields: {
                name: "Full Name",
                email: "Email Address",
                subject: "Subject",
                message: "Your Message",
            },
            placeholders: {
                name: "Enter your name",
                email: "Enter your email address",
                subject: "What is this about?",
                message: "Write your message here...",
            },
            requiredNote: "Required fields",
            button: "Send Message",
            sending: "Sending...",
            success: "Your message has been sent successfully!",
            error: "Failed to send your message. Please try again.",
            emailRejected:
                "This email address can't receive mail. Please check it or use a different one.",
                            emailIssues: {
                title: "This email can't be used",
                format:
                    "The email format isn't valid. Use a format like name@example.com.",
                disposable:
                    "“{domain}” is a temporary (disposable) email service, so I can't reply to it. Please use your regular email address.",
                typo:
                    "The domain “{domain}” looks like a typo. Did you mean “{suggestion}”?",
                no_mail:
                    "The domain “{domain}” doesn't exist or can't receive email. Please check the part after the @ sign.",
            },
            successTitle: "Success",
            errorTitle: "Failed",
            closeNotice: "Close notification",
            validation: {
                summaryOne: "1 field needs your attention",
                summaryMany: "{count} fields need your attention",
                hint: "Select an item to jump to it.",
                completed: "Completed",
                missing: "Needs attention",
                progress: "{done} of {total} fields completed",
                errors: {
                    name: {
                        empty: "Please enter your full name.",
                        short: "Name must be at least 2 characters.",
                    },
                    email: {
                        empty: "Please enter your email address.",
                        invalid: "Enter a valid email, like name@example.com.",
                    },
                    subject: {
                        empty: "Please tell me what this is about.",
                        short: "Subject must be at least 3 characters.",
                    },
                    message: {
                        empty: "Please write your message.",
                        short: "{count} more needed (minimum 10 characters).",
                    },
                },
            },
        },

        footer: {
            copyright: "All rights reserved.",
            backToTop: "Back to Top",
        },
    },

    id: {
        nav: {
            home: "Beranda",
            about: "Tentang",
            skills: "Keahlian",
            projects: "Proyek",
            achievements: "Pencapaian",
            contact: "Kontak",
            toggle: "Buka atau tutup navigasi",
        },

        controls: {
            language: "Bahasa",
            langId: "Bahasa Indonesia",
            langEn: "Bahasa Inggris",
            theme: "Tema",
            light: "Terang",
            dark: "Gelap",
        },

        hero: {
            welcome: "Selamat datang,",
            greeting: "Saya Yoga",
            intro:
                "Mahasiswa Informatika yang antusias pada pengembangan perangkat lunak, kecerdasan buatan, dan pembuatan solusi digital yang bermanfaat.",
            resume: "Resume",
            cv: "CV",
            viewResume: "Lihat Resume",
            viewCv: "Lihat CV",
            explore: "Lihat Karya Saya",
            profileAlt: "Foto profil Yoga Pratama",
        },

        about: {
            eyebrow: "TENTANG SAYA",
            heading: "Mengubah ide menjadi",
            headingAccent: "pengalaman digital.",
            description:
                "Saya senang mengeksplorasi teknologi baru, mengembangkan solusi praktis, dan mengubah ide menjadi produk digital yang memberikan manfaat nyata.",

            education: {
                title: "Pendidikan",
                items: [
                    {
                        institution: "Politeknik Negeri Jember",
                        major: "D-4, Teknik Informatika",
                        period: "2023 – Sekarang",
                    },
                    {
                        institution: "Dicoding Academy",
                        major: "Kecerdasan Buatan",
                        period: "Desember 2025 – Juni 2026",
                    },
                ],
            },

            experience: {
                title: "Pengalaman",
                items: [
                    {
                        institution: "PT Artristik Studio Bandung",
                        position: "Magang AI Agent Developer",
                        period: "Juli 2026 – November 2026",
                    },
                    {
                        institution:
                            "Kompetisi Mahasiswa Informatika Politeknik Nasional",
                        position: "Pengembangan Aplikasi Permainan",
                        period: "Juli 2025 – Oktober 2025",
                    },
                ],
            },
        },

        skills: {
            eyebrow: "KEAHLIAN SAYA",
            heading: "Teknologi dan",
            headingAccent: "perangkat yang digunakan.",
            description:
                "Kumpulan teknologi dan perangkat yang saya gunakan untuk membangun aplikasi, mengembangkan perangkat lunak, dan mengeksplorasi kecerdasan buatan.",
            levels: {
                advanced: "Mahir",
                intermediate: "Menengah",
                beginner: "Pemula",
            },
        },

        projects: {
            eyebrow: "KARYA YANG TELAH DIBUAT",
            heading: "Proyek",
            headingAccent: "pilihan.",
            description:
                "Kumpulan proyek yang menunjukkan pengalaman saya dalam bidang kecerdasan buatan, pengembangan aplikasi mobile, dan rekayasa perangkat lunak.",
            viewProject: "Lihat Proyek",
            aboutProject: "Tentang Proyek Ini",
            github: "Lihat Repositori GitHub",
            company: "Perusahaan",
            client: "Klien",
            close: "Tutup pratinjau proyek",
            prev: "Proyek sebelumnya",
            next: "Proyek berikutnya",
            hint: "Geser atau ketuk kartu",
            items: [
                {
                    name: "Chatbot Agent AI",
                    category: "Kecerdasan Buatan",
                    description:
                        "Chatbot yang dirancang untuk membantu operasional perusahaan, khususnya dalam melakukan penilaian kerentanan sistem menggunakan metode black-box dan white-box testing.",
                },
                {
                    name: "TrustTok",
                    category: "Kecerdasan Buatan",
                    description:
                        "Sistem analisis tren TikTok berbasis AI yang menggunakan IndoBERT untuk mengekstraksi nama produk dan Bi-LSTM untuk analisis sentimen. Dirancang untuk mengidentifikasi produk yang sedang tren dari banyak komentar pengguna serta membantu bisnis mengambil keputusan inventaris berdasarkan data.",
                },
                {
                    name: "Amuba Note",
                    category: "Aplikasi Mobile",
                    description:
                        "Aplikasi mobile untuk mencatat yang dikembangkan menggunakan Flutter dan Dart, dengan tujuan memberikan pengalaman penggunaan yang praktis dan efisien.",
                },
            ],
        },

        achievements: {
            eyebrow: "PRESTASI",
            heading: "Pencapaian Saya",
            description:
                "Penghargaan dan pencapaian yang saya raih selama perjalanan akademik dan teknologi.",
            close: "Tutup pratinjau prestasi",
            items: [
                {
                    title: "Juara 2 - Art & Visualization",
                    event: "KMIPN-VII 2025",
                    description:
                        "Meraih juara kedua dalam kategori Art & Visualization pada Kompetisi Mahasiswa Informatika Politeknik Nasional tahun 2025.",
                },
            ],
        },

        contact: {
            eyebrow: "HUBUNGI SAYA",
            heading: "Mari Terhubung",
            description:
                "Punya pertanyaan, proyek, atau ingin menjalin kerja sama? Kirimkan pesan langsung melalui formulir ini. Saya akan senang mendengar dari Anda.",
            fields: {
                name: "Nama Lengkap",
                email: "Alamat Email",
                subject: "Subjek",
                message: "Pesan Anda",
            },
            placeholders: {
                name: "Masukkan nama Anda",
                email: "Masukkan alamat email Anda",
                subject: "Apa yang ingin dibahas?",
                message: "Tuliskan pesan Anda di sini...",
            },
            requiredNote: "Wajib diisi",
            button: "Kirim Pesan",
            sending: "Mengirim...",
            success: "Pesan berhasil dikirim!",
            error: "Pesan gagal dikirim. Silakan coba lagi.",
            emailRejected:
                "Alamat email ini tidak dapat menerima surat. Periksa kembali atau gunakan email lain.",
                        emailIssues: {
                title: "Email ini tidak dapat digunakan",
                format:
                    "Format email tidak valid. Gunakan format seperti nama@contoh.com.",
                disposable:
                    "“{domain}” adalah layanan email sementara (disposable), sehingga saya tidak bisa membalasnya. Gunakan alamat email aktif Anda.",
                typo:
                    "Domain “{domain}” sepertinya salah ketik. Maksud Anda “{suggestion}”?",
                no_mail:
                    "Domain “{domain}” tidak ditemukan atau tidak dapat menerima email. Periksa kembali bagian setelah tanda @.",
            },
            successTitle: "Berhasil",
            errorTitle: "Gagal",
            closeNotice: "Tutup notifikasi",
            validation: {
                summaryOne: "1 isian perlu diperiksa",
                summaryMany: "{count} isian perlu diperiksa",
                hint: "Pilih salah satu untuk langsung menuju isiannya.",
                completed: "Sudah terisi",
                missing: "Perlu diperiksa",
                progress: "{done} dari {total} isian terisi",
                errors: {
                    name: {
                        empty: "Nama lengkap belum diisi.",
                        short: "Nama minimal 2 karakter.",
                    },
                    email: {
                        empty: "Alamat email belum diisi.",
                        invalid: "Masukkan email yang valid, misalnya nama@contoh.com.",
                    },
                    subject: {
                        empty: "Subjek belum diisi.",
                        short: "Subjek minimal 3 karakter.",
                    },
                    message: {
                        empty: "Pesan belum ditulis.",
                        short: "Kurang {count} karakter lagi (minimal 10 karakter).",
                    },
                },
            },
        },

        footer: {
            copyright: "Hak cipta dilindungi.",
            backToTop: "Kembali ke Atas",
        },
    },
};

export default translations;