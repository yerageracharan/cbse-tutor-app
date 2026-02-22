export interface NCERTChapter {
    id: string;
    subject: 'physics' | 'chemistry';
    chapter: number;
    title: string;
    pdfUrl: string;
    ncertUrl: string;
}

// NCERT Class 10 Science chapters
// Official NCERT PDF URLs — these open directly
// Physics chapters: 10–14 in the Science book
// Chemistry chapters: 1–9 in the Science book
// Individual chapter PDFs from ncert.nic.in
export const NCERT_CHAPTERS: NCERTChapter[] = [
    // ⚡ Physics
    {
        id: 'phy-light',
        subject: 'physics',
        chapter: 10,
        title: 'Light — Reflection & Refraction',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc110.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=10-14',
    },
    {
        id: 'phy-eye',
        subject: 'physics',
        chapter: 11,
        title: 'Human Eye & Colourful World',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc111.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=10-14',
    },
    {
        id: 'phy-electricity',
        subject: 'physics',
        chapter: 12,
        title: 'Electricity',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc112.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=10-14',
    },
    {
        id: 'phy-magnetic',
        subject: 'physics',
        chapter: 13,
        title: 'Magnetic Effects of Electric Current',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc113.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=10-14',
    },
    {
        id: 'phy-energy',
        subject: 'physics',
        chapter: 14,
        title: 'Sources of Energy',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc114.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=10-14',
    },

    // 🧪 Chemistry
    {
        id: 'chem-reactions',
        subject: 'chemistry',
        chapter: 1,
        title: 'Chemical Reactions & Equations',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc101.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=1-9',
    },
    {
        id: 'chem-acids',
        subject: 'chemistry',
        chapter: 2,
        title: 'Acids, Bases & Salts',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc102.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=1-9',
    },
    {
        id: 'chem-metals',
        subject: 'chemistry',
        chapter: 3,
        title: 'Metals & Non-metals',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc103.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=1-9',
    },
    {
        id: 'chem-carbon',
        subject: 'chemistry',
        chapter: 4,
        title: 'Carbon & its Compounds',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc104.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=1-9',
    },
    {
        id: 'chem-periodic',
        subject: 'chemistry',
        chapter: 5,
        title: 'Periodic Classification of Elements',
        pdfUrl: 'https://ncert.nic.in/textbook/pdf/jesc105.pdf',
        ncertUrl: 'https://ncert.nic.in/textbook.php?jesc1=1-9',
    },
];
