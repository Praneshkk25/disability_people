'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, ArrowLeft, Volume2, Settings, MessageSquare, Play } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

// Helper to map i18n codes to Web Speech API codes
const getSpeechLang = (code: string) => {
    const map: Record<string, string> = {
        'en': 'en-US',
        'hi': 'hi-IN',
        'ta': 'ta-IN',
        'te': 'te-IN',
        'kn': 'kn-IN',
        'ml': 'ml-IN'
    };
    return map[code] || 'en-US';
};

export default function AudioAssistance() {
    const { t, i18n } = useTranslation();
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState<string[]>([]);
    const [volume, setVolume] = useState(50);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event: any) => {
                const results = event.results;
                const newTranscript: string[] = [];
                for (let i = event.resultIndex; i < results.length; ++i) {
                    if (results[i].isFinal) {
                        newTranscript.push(results[i][0].transcript);
                    }
                }
                if (newTranscript.length > 0) {
                    setTranscript(prev => [...prev, ...newTranscript].slice(-10));
                }
            };

            recognitionRef.current.onerror = (event: any) => {
                if (event.error === 'no-speech') {
                    // Ignore no-speech error as it just means the user didn't say anything
                    // We can optionally stop listening or just let it be
                    return;
                }
                console.error('Speech recognition error', event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        } else {
            console.warn('Web Speech API not supported');
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    // Update language when i18n language changes
    useEffect(() => {
        if (recognitionRef.current) {
            recognitionRef.current.lang = getSpeechLang(i18n.language);
        }
    }, [i18n.language]);

    const toggleListening = () => {
        if (isListening) {
            try {
                recognitionRef.current?.stop();
            } catch (error) {
                console.error('Error stopping recognition:', error);
            }
            setIsListening(false);
        } else {
            try {
                setTranscript([]); // Clear previous transcript on new session
                recognitionRef.current.lang = getSpeechLang(i18n.language);
                recognitionRef.current?.start();
                setIsListening(true);
            } catch (error) {
                console.error('Error starting recognition:', error);
                // If it's already started, we can try to sync state or just ignore
                if (error instanceof DOMException && error.name === 'InvalidStateError') {
                    setIsListening(true); // Assume it's running
                }
            }
        }
    };

    const speakText = (text: string) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = getSpeechLang(i18n.language);
            utterance.volume = volume / 100;
            window.speechSynthesis.speak(utterance);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        {t('back_home')}
                    </Link>
                    <h1 className="text-xl font-bold">{t('audio_assistance_title')}</h1>
                    <div className="w-24"></div> {/* Spacer for centering */}
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Microphone Interface */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent dark:from-blue-900/10 pointer-events-none" />

                        <motion.div
                            animate={isListening ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                            className="relative z-10"
                        >
                            <button
                                onClick={toggleListening}
                                className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${isListening
                                    ? 'bg-red-500 hover:bg-red-600 shadow-red-500/30'
                                    : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/30'
                                    }`}
                            >
                                {isListening ? (
                                    <MicOff className="w-12 h-12 text-white" />
                                ) : (
                                    <Mic className="w-12 h-12 text-white" />
                                )}
                            </button>

                            {/* Ripple Effect */}
                            {isListening && (
                                <>
                                    <motion.div
                                        initial={{ opacity: 0.5, scale: 1 }}
                                        animate={{ opacity: 0, scale: 2 }}
                                        transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                                        className="absolute inset-0 rounded-full bg-red-500 -z-10"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0.5, scale: 1 }}
                                        animate={{ opacity: 0, scale: 2 }}
                                        transition={{ repeat: Infinity, duration: 2, delay: 0.5, ease: "easeOut" }}
                                        className="absolute inset-0 rounded-full bg-red-500 -z-10"
                                    />
                                </>
                            )}
                        </motion.div>

                        <p className="mt-8 text-lg font-medium text-gray-600 dark:text-gray-300">
                            {isListening ? t('listening') : t('tap_to_listen')}
                        </p>
                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 text-center max-w-xs">
                            {getSpeechLang(i18n.language)}
                        </p>
                    </div>

                    {/* Controls & Transcript */}
                    <div className="space-y-6">
                        {/* Volume Control */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold flex items-center">
                                    <Volume2 className="w-5 h-5 mr-2 text-blue-500" />
                                    Audio Enhancement
                                </h3>
                                <span className="text-sm font-medium text-gray-500">{volume}%</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={volume}
                                onChange={(e) => setVolume(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                            />
                        </div>

                        {/* Live Transcript */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 flex-1 min-h-[200px]">
                            <h3 className="text-lg font-semibold flex items-center mb-4">
                                <MessageSquare className="w-5 h-5 mr-2 text-green-500" />
                                {t('live_transcript')}
                            </h3>
                            <div className="space-y-3 h-48 overflow-y-auto pr-2 custom-scrollbar">
                                <AnimatePresence mode='popLayout'>
                                    {transcript.length === 0 ? (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="text-gray-400 italic text-center mt-10"
                                        >
                                            Transcript will appear here...
                                        </motion.p>
                                    ) : (
                                        transcript.map((text, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0 }}
                                                className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-sm flex justify-between items-start group"
                                            >
                                                <span>{text}</span>
                                                <button
                                                    onClick={() => speakText(text)}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity ml-2 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                                                >
                                                    <Play className="w-3 h-3" />
                                                </button>
                                            </motion.div>
                                        ))
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
