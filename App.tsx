import React from 'react';
import Chatbot from './Chatbot';
import { motion } from 'framer-motion';

// --- HELPER & ICON COMPONENTS (Defined outside App to prevent re-renders) ---

const CheckIcon = () => (
    <svg className="h-6 w-6 flex-shrink-0 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const CrossIcon = () => (
    <svg className="h-6 w-6 flex-shrink-0 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const ArrowIcon = () => (
    <svg className="h-6 w-6 flex-shrink-0 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
    </svg>
);


const LocationIcon = () => (
    <svg className="h-10 w-10 text-slate-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);

interface ListItemProps {
    children: React.ReactNode;
    icon: 'check' | 'cross' | 'arrow';
}

const ListItem: React.FC<ListItemProps> = ({ children, icon }) => {
    const iconMap = {
        check: <CheckIcon />,
        cross: <CrossIcon />,
        arrow: <ArrowIcon />
    };
    return (
        <li className="flex items-start">
            <div className="flex-shrink-0 mt-0.5">{iconMap[icon]}</div>
            <p className="ml-4 text-slate-700">{children}</p>
        </li>
    );
};

// --- MAIN APP COMPONENT ---

export default function App() {
    const formUrl = 'https://forms.gle/t8zih3aoSMmRnmPz7';

    const handleApplyClick = () => {
        window.open(formUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="bg-slate-50 text-slate-800 antialiased">
            <main>
                {/* 1. Hero Section */}
                <section className="relative bg-white py-20 sm:py-32 overflow-hidden">
                    {/* Background Decorative Elements */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
                        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[100px] opacity-60"></div>
                        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-100 rounded-full blur-[100px] opacity-60"></div>
                    </div>

                    <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                                Stop Looking for a Job.<br />
                                <span className="text-blue-600">Start Building a Career.</span>
                            </h1>
                            <p className="mt-8 text-lg sm:text-xl leading-8 text-slate-600 max-w-2xl mx-auto">
                                This is a demanding, in-person Operations & Growth role for a high-performer. We are not hiring beginners.
                            </p>
                            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                                <button onClick={handleApplyClick} className="w-full sm:w-auto px-8 py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all hover:scale-105 active:scale-95">
                                    Apply If You’re Serious
                                </button>
                                <p className="text-sm text-slate-500 font-medium">Limited spots available for Q1 2026</p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 2. Who This Role Is For */}
                <section className="py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <h2 className="text-3xl sm:text-4xl font-bold text-center">Who This Role Is For</h2>
                        <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-lg">
                            <ListItem icon="check">You have excellent written and spoken English.</ListItem>
                            <ListItem icon="check">You are tech-savvy and internet-native.</ListItem>
                            <ListItem icon="check">You are comfortable with all major social media platforms.</ListItem>
                            <ListItem icon="check">You use AI tools (ChatGPT, Gemini) to work faster.</ListItem>
                            <ListItem icon="check">You learn fast and adapt to new systems quickly.</ListItem>
                            <ListItem icon="check">You take ownership and get things done.</ListItem>
                            <ListItem icon="check">You want long-term growth, not just a 9-to-5 job.</ListItem>
                        </ul>
                    </div>
                </section>

                {/* 3. Who This Role Is NOT For */}
                <section className="bg-white py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <div className="bg-red-50/50 border-l-4 border-red-500 rounded-r-lg p-8">
                            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Who This Role Is NOT For</h2>
                            <ul className="mt-8 space-y-5 text-lg">
                                <ListItem icon="cross">This is <span className="font-bold">not a remote role.</span> You must work from our office.</ListItem>
                                <ListItem icon="cross">This is not a side hustle or part-time gig.</ListItem>
                                <ListItem icon="cross">People who need constant supervision or hand-holding.</ListItem>
                                <ListItem icon="cross">Beginners or freshers with zero real-world experience.</ListItem>
                                <ListItem icon="cross">Anyone uncomfortable with learning and using AI and new technologies daily.</ListItem>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* 4. What You’ll Be Doing */}
                <section className="py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <h2 className="text-3xl sm:text-4xl font-bold text-center">What You'll Be Doing</h2>
                        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-lg">
                            <ListItem icon="arrow">Supporting daily operations and internal systems.</ListItem>
                            <ListItem icon="arrow">Managing digital tools, dashboards, and workflows.</ListItem>
                            <ListItem icon="arrow">Assisting with social media, content, and coordination.</ListItem>
                            <ListItem icon="arrow">Using AI tools to improve speed and efficiency.</ListItem>
                            <ListItem icon="arrow">Communicating clearly with the team via Slack and email.</ListItem>
                            <ListItem icon="arrow">Solving problems independently and proactively.</ListItem>
                        </ul>
                    </div>
                </section>

                {/* 5. Skills & Experience */}
                <section className="bg-white py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <h2 className="text-3xl sm:text-4xl font-bold text-center">Skills & Experience Required</h2>
                        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-lg">
                            <ListItem icon="check">Strong English communication (written & verbal).</ListItem>
                            <ListItem icon="check">Demonstrable experience with technology and digital tools.</ListItem>
                            <ListItem icon="check">Deep familiarity with social media platforms.</ListItem>
                            <ListItem icon="check">AI tool usage or a strong, proven willingness to learn.</ListItem>
                            <ListItem icon="check">Excellent organizational and execution skills.</ListItem>
                            <ListItem icon="check">A professional attitude and a high standard of work.</ListItem>
                        </ul>
                    </div>
                </section>

                {/* 6. Work Setup */}
                <section className="py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <div className="bg-slate-100 border-2 border-slate-300 rounded-xl p-8 sm:p-12 text-center">
                            <LocationIcon />
                            <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-slate-900">IN-PERSON ROLE</h2>
                            <p className="mt-4 text-xl text-slate-700">This is an office-based position in India.</p>
                            <div className="mt-6 text-lg text-slate-600 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6">
                                <span>✔ Full-Time Commitment</span>
                                <span>✔ Long-Term Opportunity</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. Compensation & Growth */}
                <section className="bg-white py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold">Compensation & Growth</h2>
                        <div className="mt-8 bg-blue-50/70 inline-block px-6 py-3 rounded-lg">
                            <p className="text-lg text-slate-700">Starting Salary:</p>
                            <p className="text-3xl font-bold text-blue-800">₹25,000 per month</p>
                        </div>
                        <p className="mt-8 text-xl font-semibold text-slate-800">Your growth is tied to your performance.</p>
                        <p className="mt-2 max-w-2xl mx-auto text-lg text-slate-600">We believe in rewarding responsibility. As you contribute more, you earn more. This is a long-term career path with significant opportunities for skill development and exposure to modern business systems.</p>
                    </div>
                </section>

                {/* 8. Why Join Us */}
                <section className="py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <h2 className="text-3xl sm:text-4xl font-bold text-center">Why Join Us?</h2>
                        <p className="mt-4 text-lg text-center text-slate-600">We're a small, sharp, high-output team — not a corporate factory.</p>
                        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-lg">
                            <ListItem icon="check">Work with modern tools, AI, and automation daily.</ListItem>
                            <ListItem icon="check">You'll learn fast and grow your skills even faster.</ListItem>
                            <ListItem icon="check">Small team means real responsibility and direct impact.</ListItem>
                            <ListItem icon="check">No corporate bureaucracy or micromanagement.</ListItem>
                            <ListItem icon="check">Gain real-world skills and valuable experience.</ListItem>
                        </ul>
                    </div>
                </section>

                {/* 9. Application Process */}
                <section className="bg-white py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <h2 className="text-3xl sm:text-4xl font-bold text-center">Application Process</h2>
                        <ol className="mt-10 space-y-8 relative">
                            <div className="absolute left-4 sm:left-1/2 top-5 bottom-5 w-0.5 bg-slate-200" aria-hidden="true"></div>
                            {['Apply', 'Screening', 'Interview', 'Decision'].map((step, index) => (
                                <li key={step} className="relative flex items-center justify-start sm:justify-center">
                                    <div className={`flex items-center w-full ${index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                                        <div className="z-10 flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold">{index + 1}</div>
                                        <div className={`bg-slate-100 p-4 rounded-lg w-full sm:w-5/12 ${index % 2 === 0 ? 'sm:ml-8' : 'sm:mr-8 ml-4 sm:ml-0'}`}>
                                            <h3 className="font-bold text-lg text-slate-800">{step}</h3>
                                            <p className="text-slate-600 text-sm">
                                                {step === 'Apply' && 'Click "Apply Now" and fill out the short form.'}
                                                {step === 'Screening' && 'We review every application carefully.'}
                                                {step === 'Interview' && 'Shortlisted candidates will be contacted for an in-person interview.'}
                                                {step === 'Decision' && 'We make a final decision and extend an offer.'}
                                            </p>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-10 text-center text-slate-600">Please note: Only serious applicants who are shortlisted will be contacted.</p>
                    </div>
                </section>

                {/* 10. Final CTA */}
                <section className="bg-slate-900 py-20 sm:py-32">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">
                            If you’re sharp, motivated, and ready to grow — apply now.
                        </h2>
                        <p className="mt-4 text-lg text-slate-300">
                            If not, this role isn’t for you.
                        </p>
                        <div className="mt-10">
                            <button onClick={handleApplyClick} className="px-8 py-4 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform hover:scale-105">
                                Apply Now – Serious Candidates Only
                            </button>
                        </div>
                    </div>
                </section>
                <Chatbot />
            </main>

            <footer className="bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center text-slate-500">
                    &copy; {new Date().getFullYear()} Digital Growth Co. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
